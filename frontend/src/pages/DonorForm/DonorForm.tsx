import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import PageIntro from "../../components/PageIntro";
import FormField from "../../components/FormField";
import { DonorFormValues } from "../../types";
import * as api from "../../services/api";

const DonorForm = () => {
  const { register, handleSubmit } = useForm<DonorFormValues>();
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (values) => {
    await api.registerDonor(values);
    navigate("/appointment/receipt", { state: { ...values, token: "DN-3021" } });
  });

  return (
    <div className="layout-grid page-space">
      <PageIntro
        title="Donor registration"
        subtitle="Pick a city, confirm availability, and get an instant token."
        align="left"
      />
      <form onSubmit={onSubmit} className="card form-card">
        <FormField label="Name" htmlFor="donor-name">
          <input id="donor-name" required {...register("name")} />
        </FormField>
        <FormField label="Age" htmlFor="donor-age">
          <input id="donor-age" type="number" min={18} max={65} required {...register("age", { valueAsNumber: true })} />
        </FormField>
        <FormField label="Blood group" htmlFor="donor-blood">
          <select id="donor-blood" {...register("bloodGroup")} required>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
              <option key={group}>{group}</option>
            ))}
          </select>
        </FormField>
        <FormField label="City" htmlFor="donor-city">
          <input id="donor-city" required {...register("city")} />
        </FormField>
        <FormField label="Availability" htmlFor="donor-availability">
          <select id="donor-availability" {...register("availability")} required>
            <option value="morning">Morning slot</option>
            <option value="afternoon">Afternoon slot</option>
            <option value="evening">Evening slot</option>
          </select>
        </FormField>
        <FormField label="Appointment date" htmlFor="donor-date">
          <input id="donor-date" type="date" required {...register("appointmentDate")} />
        </FormField>
        <button type="submit" className="btn-primary">
          Submit & generate receipt
        </button>
      </form>
    </div>
  );
};

export default DonorForm;

