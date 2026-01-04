import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

const VerifyEmail = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [state, setState] = useState({ loading: true, message: "", error: "" });

  useEffect(() => {
    const verify = async () => {
      try {
        const token = params.get("token");
        const email = params.get("email");
        const { data } = await api.post("/api/auth/verify-email", { token, email });
        setState({ loading: false, message: data.message, error: "" });
        setTimeout(() => navigate("/login"), 2000);
      } catch (err) {
        setState({
          loading: false,
          message: "",
          error: err.response?.data?.message || "Verification failed"
        });
      }
    };
    verify();
  }, [params, navigate]);

  if (state.loading) return <Loader />;
  return (
    <div className="centered">
      {state.error ? <p className="error">{state.error}</p> : <p className="success">{state.message}</p>}
    </div>
  );
};

export default VerifyEmail;
