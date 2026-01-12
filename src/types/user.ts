export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'student' | 'driver' | 'admin';
  isActive: boolean;
  isEmailVerified: boolean;
  studentId?: string;
  balance?: number;
  phone?: string;
  picture?: string;
  licenseNumber?: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}
