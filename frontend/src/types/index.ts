export type Role = "donor" | "receiver" | "admin";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  token?: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload extends LoginPayload {
  name: string;
  role: Role;
  otp: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  logout: () => void;
}

export interface DonorFormValues {
  name: string;
  age: number;
  bloodGroup: string;
  city: string;
  availability: string;
  appointmentDate: string;
}

export interface ReceiverFormValues {
  name: string;
  bloodGroup: string;
  severity: string;
  city: string;
  branchId: number;
  labId: number;
  urgent: boolean;
  neededDate: string;
}

