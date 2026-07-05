import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import * as authService from '../services/auth.service';

export const loginHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);
  sendSuccess(res, result, 'Login successful');
});

export const meHandler = asyncHandler(async (req: Request, res: Response) => {
  const admin = await authService.getAdminById(req.admin!.id);
  sendSuccess(res, {
    id: admin._id.toString(),
    name: admin.name,
    email: admin.email,
    role: admin.role,
  });
});
