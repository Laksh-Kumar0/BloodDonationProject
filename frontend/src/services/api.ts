import axios from "axios";
import {
  AuthResponse,
  DonorFormValues,
  ReceiverFormValues,
  SignupPayload
} from "../types";

const client = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const login = async (payload: { email: string; password: string }) => {
  const { data } = await client.post<AuthResponse>("/auth/login.php", payload);
  return data;
};

export const signup = async (payload: SignupPayload) => {
  const { data } = await client.post<AuthResponse>(
    "/auth/signup.php",
    payload
  );
  return data;
};

export const sendOtp = async (email: string) => {
  const { data } = await client.post("/auth/send_otp.php", { email });
  return data;
};

export const verifyOtp = async (email: string, otp: string) => {
  const { data } = await client.post("/auth/verify_otp.php", { email, otp });
  return data;
};

export const registerDonor = async (payload: DonorFormValues) => {
  const { data } = await client.post("/donor/register.php", payload);
  return data;
};

export const addRequest = async (payload: ReceiverFormValues) => {
  const { data } = await client.post("/receiver/add_request.php", payload);
  return data;
};

export const fetchSeverityLevels = async () => {
  const { data } = await client.get("/receiver/severity_levels.php");
  return data.levels;
};

export const fetchLabs = async () => {
  const { data } = await client.get("/dropdown/get_labs.php");
  return data.labs;
};

export const fetchCities = async () => {
  const { data } = await client.get("/dropdown/get_cities.php");
  return data.cities;
};

export const fetchBranches = async (cityId: number) => {
  const { data } = await client.get("/dropdown/get_branches.php", {
    params: { city_id: cityId }
  });
  return data.branches;
};

