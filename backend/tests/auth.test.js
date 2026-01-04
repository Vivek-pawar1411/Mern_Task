import mongoose from "mongoose";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";
import User from "../src/models/User.js";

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

describe("Auth flow", () => {
  it("signs up, verifies email, and logs in", async () => {
    const signupRes = await request(app)
      .post("/api/auth/signup")
      .send({ name: "Test User", email: "test@example.com", password: "Password123" });

    expect(signupRes.status).toBe(201);
    expect(signupRes.body.message).toMatch(/verify your email/i);

    const user = await User.findOne({ email: "test@example.com" });
    expect(user).toBeTruthy();
    expect(user.isVerified).toBe(false);
    expect(user.verificationToken).toBeTruthy();

    const verifyRes = await request(app)
      .post("/api/auth/verify-email")
      .send({ token: user.verificationToken, email: user.email });

    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.message).toMatch(/verified/i);

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: "test@example.com", password: "Password123" });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.token).toBeTruthy();
    expect(loginRes.body.user.email).toBe("test@example.com");
  });
});
