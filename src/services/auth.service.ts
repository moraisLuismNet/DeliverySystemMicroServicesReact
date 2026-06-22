import { fetchApi } from "../utils/fetch-api.ts";
import { IApiResponse } from "../interfaces/api-response.interface.ts";
import { ILogin, ILoginResponse } from "../interfaces/login.interface.ts";
import { IRegister } from "../interfaces/register.interface.ts";

export const authService = {
  login: (data: ILogin) =>
    fetchApi.post<IApiResponse<ILoginResponse>>("auth/login", data),

  register: (data: IRegister) =>
    fetchApi.post<IApiResponse<string>>("auth/register", data),
};
