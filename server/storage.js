import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export class MemStorage {
  constructor() {
    this.users = new Map();
    this.requests = new Map();
    
    // Add default admin user
    this.createUser({
      name: "Admin User",
      email: "admin@college.edu",
      password: bcrypt.hashSync("admin123", 10),
      role: "admin",
      department: "Administration",
      semester: null,
      duesCleared: true,
    });
  }

  // User methods
  async getUser(id) {
    return this.users.get(id);
  }

  async getUserByEmail(email) {
    return Array.from(this.users.values()).find(
      (user) => user.email === email
    );
  }

  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllUsers() {
    return Array.from(this.users.values());
  }

  async updateUser(id, updates) {
    const user = this.users.get(id);
    if (!user) return null;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  // Request methods
  async createRequest(insertRequest) {
    const id = `REQ-${String(this.requests.size + 1).padStart(3, '0')}`;
    const request = {
      ...insertRequest,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.requests.set(id, request);
    return request;
  }

  async getRequest(id) {
    return this.requests.get(id);
  }

  async getAllRequests() {
    return Array.from(this.requests.values()).sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  async getRequestsByStudent(studentId) {
    return Array.from(this.requests.values())
      .filter((req) => req.studentId === studentId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async updateRequest(id, updates) {
    const request = this.requests.get(id);
    if (!request) return null;
    const updated = {
      ...request,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.requests.set(id, updated);
    return updated;
  }

  async deleteRequest(id) {
    return this.requests.delete(id);
  }
}

export const storage = new MemStorage();
