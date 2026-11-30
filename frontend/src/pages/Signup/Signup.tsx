import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import PageIntro from "../../components/PageIntro";
import FormField from "../../components/FormField";
import { SignupPayload } from "../../types";
import * as api from "../../services/api";

const Signup = () => {
  const { register, handleSubmit, watch } = useForm<SignupPayload>({
    defaultValues: { role: "receiver" }
  });
  const navigate = useNavigate();

  const email = watch("email");

  const onSubmit = handleSubmit(async (values) => {
    await api.signup(values);
    navigate("/otp", { state: { email: values.email } });
  });

  const handleSendOtp = async () => {
    if (email) {
      await api.sendOtp(email);
      alert("OTP sent to your email.");
    }
  };

  return (
    <div className="layout-grid page-space">
      <PageIntro
        title="Create your account"
        subtitle="Choose donor or receiver — admins can upgrade you later."
        align="left"
      />
      <form onSubmit={onSubmit} className="card form-card">
        <FormField label="Full name" htmlFor="name">
          <input id="name" required {...register("name")} />
        </FormField>
        <FormField label="Email" htmlFor="signup-email">
          <input id="signup-email" type="email" required {...register("email")} />
        </FormField>
        <FormField label="Password" htmlFor="signup-password">
          <input
            id="signup-password"
            type="password"
            required
            {...register("password")}
          />
        </FormField>
        <FormField label="Role" htmlFor="role">
          <select id="role" {...register("role")}>
            <option value="donor">Donor</option>
            <option value="receiver">Receiver</option>
          </select>
        </FormField>
        <FormField label="OTP" htmlFor="otp" hint="Click send to receive a code.">
          <div className="otp-row">
            <input id="otp" required maxLength={6} {...register("otp")} />
            <button type="button" className="btn-outline" onClick={handleSendOtp}>
              Send OTP
            </button>
          </div>
        </FormField>
        <button type="submit" className="btn-primary">
          Continue
        </button>
      </form>
    </div>
  );
};

export default Signup;

