import { Router } from "express";
import { login, register } from "../controllers/auth.controller";
import { protect, authorize } from "../middleware/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.get("/admin-dashboard", protect, authorize("ADMIN"), (req, res) => {
  res.json({ message: "Welcome Admin!" });
});

export default router;