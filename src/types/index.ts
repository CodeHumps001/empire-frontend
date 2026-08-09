export type Role = "SUPER_ADMIN" | "ADMIN" | "STAFF";
export type AttendanceStatus = "PRESENT" | "LATE" | "ON_LEAVE" | "ABSENT";

export interface Hospital {
  id: string;
  name: string;
  slug: string;
  address?: string | null;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  timezone: string;
}

export interface User {
  id: string;
  hospitalId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  department?: string | null;
  position?: string | null;
  role: Role;
  isActive: boolean;
  mustChangePassword: boolean;
  avatarUrl?: string | null;
  createdAt?: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  hospitalId: string;
  date: string;
  clockIn?: string | null;
  clockOut?: string | null;
  clockInDistanceM?: number | null;
  clockOutDistanceM?: number | null;
  status: AttendanceStatus;
  notes?: string | null;
  user?: { firstName: string; lastName: string; email: string; department?: string | null };
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PlatformHospital {
  id: string;
  name: string;
  slug: string;
  address?: string | null;
  status: "PENDING" | "ACTIVE" | "SUSPENDED";
  createdAt: string;
  staffCount: number;
  admin: { firstName: string; lastName: string; email: string; phone?: string | null } | null;
}
