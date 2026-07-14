import { SessionOptions } from "iron-session";

export interface SessionData {
  isAuthenticated: boolean;
  username: string;
}

export const defaultSession: SessionData = {
  isAuthenticated: false,
  username: "",
};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET as string,
  cookieName: "auth_session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  },
};
