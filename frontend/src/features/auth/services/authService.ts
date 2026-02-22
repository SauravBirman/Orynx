import api from "../../../shared/utils/api"
import type { LoginRequest, RegisterRequest } from "../types"

export const login = async (data: LoginRequest) => {
  const res = await api.post("/auth/login", data)
  return res.data
}

export const register = async (data: RegisterRequest) => {
  const res = await api.post("/auth/register", data)
  return res.data
}
