export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role: "PATIENT" | "DOCTOR" | "HOSPITAL_ADMIN";
}

export interface AuthResponse {
  token: string;
}
