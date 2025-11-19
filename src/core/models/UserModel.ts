export interface UserModel {
  name: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  documentType: string;
  documentNumber: string;
  phoneNumber: string;
  birthDate: Date;
  role: string;
}

export interface UserLoginModel {
  username: string;
  password: string;
}

export interface UserFireModel {
  name: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  documentType: string;
  documentNumber: string;
  phoneNumber: string;
  birthDate: Date;
  role: "USER" | "ADMIN";
}

export interface AuthUser {
  uid: string;
  email: string;
  username?: string;
  displayName?: string;
  role?: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userdata: UserModel) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}