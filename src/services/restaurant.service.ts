import { fetchApi } from "../utils/fetch-api.ts";
import { IApiResponse } from "../interfaces/api-response.interface.ts";
import { IRestaurant, ICreateRestaurant, IUpdateRestaurant } from "../interfaces/restaurant.interface.ts";

export const restaurantService = {
  getAll: () =>
    fetchApi.get<IApiResponse<IRestaurant[]>>("restaurants"),

  getById: (id: number) =>
    fetchApi.get<IApiResponse<IRestaurant>>(`restaurants/${id}`),

  getAvailable: () =>
    fetchApi.get<IApiResponse<IRestaurant[]>>("restaurants/active"),

  create: (data: ICreateRestaurant) =>
    fetchApi.post<IApiResponse<IRestaurant>>("restaurants", data),

  update: (id: number, data: IUpdateRestaurant) =>
    fetchApi.put<IApiResponse<IRestaurant>>(`restaurants/${id}`, data),

  delete: (id: number) =>
    fetchApi.delete<IApiResponse<string>>(`restaurants/${id}`),
};
