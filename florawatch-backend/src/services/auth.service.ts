import { Admin } from '../models/admin.model';
import { ApiError } from '../utils/apiError';
import { signToken } from '../utils/jwt';
import { LoginInput } from '../validations/auth.validation';

export interface LoginResult {
  token: string;
  admin: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export async function login({ email, password }: LoginInput): Promise<LoginResult> {
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');

  if (!admin) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = signToken({
    id: admin._id.toString(),
    email: admin.email,
    role: admin.role,
  });

  return {
    token,
    admin: {
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  };
}

export async function getAdminById(id: string) {
  const admin = await Admin.findById(id);
  if (!admin) {
    throw ApiError.notFound('Admin not found');
  }
  return admin;
}
