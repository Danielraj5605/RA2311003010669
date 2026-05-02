import { UserRepository } from "../models/userRepository.js";
import { config } from "../config/index.js";
import { Log } from "../../../logging_middleware/index.js";

export class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(data) {
    Log("backend", "info", "service", `Attempting registration for: ${data.email}`);

    const existingUser = this.userRepository.findByEmail(data.email);
    if (existingUser) {
      Log("backend", "warn", "service", `User already exists: ${data.email}`);
      throw new Error("User already registered");
    }

    const response = await fetch(config.externalApis.registration, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: data.email,
        name: data.name,
        mobileNo: data.mobileNo,
        githubUsername: data.githubUsername,
        rollNo: data.rollNo,
        accessCode: data.accessCode,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      Log("backend", "error", "service", `Registration API failed: ${response.status} - ${errorText}`);
      throw new Error(`Registration failed: ${response.statusText}`);
    }

    const result = await response.json();
    Log("backend", "info", "service", `Registration API success for: ${data.email}`);

    const user = this.userRepository.create({
      email: data.email,
      name: data.name,
      mobileNo: data.mobileNo,
      githubUsername: data.githubUsername,
      rollNo: data.rollNo,
      accessToken: result.access_token,
    });

    return {
      user,
      token: result.access_token,
      expiresIn: result.expires_in,
    };
  }

  getUserByEmail(email) {
    return this.userRepository.findByEmail(email);
  }

  getUserById(id) {
    return this.userRepository.findById(id);
  }
}

export default AuthService;