import { Router } from "express";
import { db } from "../models/database.js";
import { config } from "../config/index.js";
import { Log } from "../../../logging_middleware/index.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const { email, name, mobileNo, githubUsername, rollNo, accessCode } = req.body;
    if (db.getUsers().find(u => u.email === email)) return res.status(409).json({ error: "User already registered" });

    const response = await fetch(config.registrationApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, mobileNo, githubUsername, rollNo, accessCode }),
    });

    if (!response.ok) throw new Error("Registration failed");
    const result = await response.json();

    const user = db.addUser({ email, name, mobileNo, githubUsername, rollNo, accessToken: result.access_token });
    Log("backend", "info", "controller", `User registered: ${email}`);

    res.status(201).json({ message: "User registered", user: { id: user.id, email: user.email, name: user.name }, access_token: result.access_token, expires_in: result.expires_in });
  } catch (error) {
    Log("backend", "error", "controller", error.message);
    res.status(500).json({ error: "Registration failed" });
  }
});

export default router;