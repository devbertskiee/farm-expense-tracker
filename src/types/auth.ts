export type SignInCredential = {
  email: string;
  password: string;
};

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}
