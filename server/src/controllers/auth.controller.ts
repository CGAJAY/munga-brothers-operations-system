import { StatusCodes } from "http-status-codes";
import { env } from "@/constants/env.schema.js";
import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { authService } from "@/services/auth.service.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const authController = {
  register: asyncHandler(async (req, res) => {
    const user = await authService.register(req.body);
    sendSuccess(res, user, StatusCodes.CREATED);
  }),

  login: asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const { account, token } = await authService.login(email, password);

    res.cookie(env.COOKIE_NAME, token, COOKIE_OPTIONS);
    sendSuccess(res, account);
  }),

  logout: asyncHandler(async (_req, res) => {
    res.clearCookie(env.COOKIE_NAME);
    sendSuccess(res, { message: "Logged out" });
  }),

  me: asyncHandler(async (req, res) => {
    sendSuccess(res, req.user);
  }),
};
