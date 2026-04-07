export interface User {
  id: number;
  username: string;
  password: string;
  role: "USER" | "ADMIN";
}

// Fake DB
export const users: User[] = [];