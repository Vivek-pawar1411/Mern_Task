import mongoose from "mongoose";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";

let mongoServer;

beforeAll(async () => {
  process.env.JWT_SECRET = "testsecret";
  process.env.CLIENT_URL = "http://localhost:5173";
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  await mongoose.connection.db.dropDatabase();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

const signupVerifyLogin = async () => {
  await request(app)
    .post("/api/auth/signup")
    .send({ name: "Api User", email: "api@example.com", password: "Password123" });
  const user = await mongoose.connection.db.collection("users").findOne({ email: "api@example.com" });
  await request(app)
    .post("/api/auth/verify-email")
    .send({ token: user.verificationToken, email: user.email });
  const loginRes = await request(app)
    .post("/api/auth/login")
    .send({ email: "api@example.com", password: "Password123" });
  return loginRes.body.token;
};

describe("Public lead validation", () => {
  it("validates lead using API key and sourceId", async () => {
    const token = await signupVerifyLogin();

    const sourceRes = await request(app)
      .post("/api/sources")
      .set("Authorization", `Bearer ${token}`)
      .send({ sourceName: "Website" });

    expect(sourceRes.status).toBe(201);
    const { sourceId, apiKey } = sourceRes.body.source;

    const publicRes = await request(app)
      .post("/api/public/validate-lead")
      .set("x-api-key", apiKey)
      .send({ sourceId, email: "lead@example.com", phone: "+15551234567" });

    expect(publicRes.status).toBe(200);
    expect(publicRes.body.status).toBe("valid");
    expect(publicRes.body.errors).toEqual([]);
  });
});
