import env from "@/config/env";
import api from "@/util/api";

// const { baseUrl } = env;


export function signIn(payload:any) {
  return api.post('https://staging-app.sarepay.com/api/v2/auth/login',payload);
}

export function signUp(payload:any) {
  return api.post('https://staging-app.sarepay.com/api/v2/auth/register',payload);
}

