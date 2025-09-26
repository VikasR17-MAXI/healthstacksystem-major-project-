export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
}

export interface Patient extends User {
  role: 'patient';
  symptoms?: string[];
}

export interface Doctor extends User {
  role: 'doctor';
  specialty: string;
}

export interface Admin extends User {
  role: 'admin';
}
