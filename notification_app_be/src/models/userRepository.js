import { getDatabase } from "./database.js";
import { Log } from "../../../logging_middleware/index.js";

export class UserRepository {
  create(userData) {
    const db = getDatabase();
    const data = db.getData();

    const user = {
      id: data.users.length + 1,
      ...userData,
      createdAt: new Date().toISOString(),
    };

    data.users.push(user);
    db.setData(data);

    Log("backend", "info", "repository", `User created with ID: ${user.id}`);
    return user;
  }

  findByEmail(email) {
    const db = getDatabase();
    const data = db.getData();
    return data.users.find((u) => u.email === email);
  }

  findById(id) {
    const db = getDatabase();
    const data = db.getData();
    return data.users.find((u) => u.id === id);
  }

  updateToken(id, accessToken) {
    const db = getDatabase();
    const data = db.getData();
    const user = data.users.find((u) => u.id === id);
    if (user) {
      user.accessToken = accessToken;
      db.setData(data);
      Log("backend", "info", "repository", `Token updated for user ID: ${id}`);
    }
  }

  findAll() {
    const db = getDatabase();
    return db.getData().users;
  }
}

export default UserRepository;