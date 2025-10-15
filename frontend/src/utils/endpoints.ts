export const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  SIGNUP: "/auth/signup",
  CREATE_ROOM: "/rooms",
  GET_ROOMS: "/rooms",
  GET_ROOM_DETAILS: (id: string) => `/rooms/${id}`,
};
