import env from "@/config/env";
import api from "@/util/api";

const { baseUrl } = env;

interface LoginPayload {
  email:"",
  password:""
}

export function login(payload: LoginPayload) {
  return api.post(`${baseUrl}/auth/login`,payload);
}

