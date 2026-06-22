import { fetchApi } from "../utils/fetch-api.ts";
import { IApiResponse } from "../interfaces/api-response.interface.ts";
import { IWhatsAppMessage, IEmailMessage } from "../interfaces/message.interface.ts";

export const messageService = {
  getWhatsAppMessages: () =>
    fetchApi.get<IApiResponse<IWhatsAppMessage[]>>("messages/whatsapp"),

  getEmailMessages: () =>
    fetchApi.get<IApiResponse<IEmailMessage[]>>("messages/emails"),

  getQrImage: () =>
    fetchApi.get<IApiResponse<{ status: string; qrImage?: string; phone?: string }>>("auth/session/qr"),

  getSessionStatus: () =>
    fetchApi.get<IApiResponse<{ status: string; phone: string | null }>>("auth/session/status"),
};
