import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import PageIntro from "../../components/PageIntro";
import * as api from "../../services/api";

interface OTPValues {
  otp: string;
}

const OTPVerify = () => {
  const { register, handleSubmit } = useForm<OTPValues>();
  const location = useLocation();
  const email = (location.state as { email?: string })?.email ?? "";
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async ({ otp }) => {
    await api.verifyOtp(email, otp);
    navigate("/login");
  });

  return (
    <div className="layout-grid page-space">
      <PageIntro
        title="Verify email"
        subtitle={`Enter the six-digit code we sent to ${email || "your inbox"}.`}
        align="left"
      />
      <form onSubmit={onSubmit} className="card form-card otp-card">
        <input
          className="otp-input"
          maxLength={6}
          required
          {...register("otp")}
        />
        <button type="submit" className="btn-primary">
          Verify
        </button>
      </form>
    </div>
  );
};

export default OTPVerify;

