import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { users } from "../models/user.model";
import { generateToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const { username, password, role } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    username,
    password: hashed,
    role: role || "USER",
  };

  users.push(newUser);

  res.json({ message: "User registered", user: newUser });
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

  const token = generateToken({ id: user.id, role: user.role });

  res.json({ token });
};