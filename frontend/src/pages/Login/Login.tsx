import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import PageIntro from "../../components/PageIntro";
import FormField from "../../components/FormField";
import { useAuth } from "../../context/AuthContext";
import { LoginPayload } from "../../types";

const Login = () => {
  const { register, handleSubmit } = useForm<LoginPayload>();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (values) => {
    await login(values);
    navigate("/dashboard");
  });

  return (
    <div className="layout-grid page-space">
      <PageIntro
        title="Welcome back"
        subtitle="Log in to manage donations, requests, and receipts."
        align="left"
      />
      <form onSubmit={onSubmit} className="card form-card">
        <FormField label="Email" htmlFor="email">
          <input id="email" type="email" required {...register("email")} />
        </FormField>
        <FormField label="Password" htmlFor="password">
          <input
            id="password"
            type="password"
            required
            {...register("password")}
          />
        </FormField>
        <button type="submit" className="btn-primary">
          Login
        </button>
        <p>
          No account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;

