export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface GetUserResponse {
  data: User;
  support?: {
    url: string;
    text: string;
  };
}

export const usersEndpoints = {
  getUser: (id: number): string => `/api/users/${id}`,
};
