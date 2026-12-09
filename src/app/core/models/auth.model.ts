export interface IRegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface IRegisterResponse {
  message: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface ISignIn {
  email: string;
  password: string;
}

export interface IAuthResponse {
  accessToken: string;
}
