import { createServer } from "http";
import { storage } from "./storage.js";
import { register, login, authMiddleware, requireRole } from "./auth.js";
import { registerSchema, loginSchema, insertRequestSchema, updateRequestStatusSchema } from "../shared/schema.js";
import { sendRequestCreatedEmail, sendRequestStatusEmail, sendAdminNotificationEmail } from "./email.js";
import multer from "multer";

const upload = multer({ dest: "uploads/" });

export async function registerRoutes(app) {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = registerSchema.parse(req.body);
      const result = await register(validatedData);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const result = await login(email, password);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    res.json({ user: req.user });
  });

  // Request routes
  app.post("/api/requests", authMiddleware, async (req, res) => {
    try {
      if (req.user.role !== "student") {
        return res.status(403).json({ error: "Only students can create requests" });
      }

      // Check eligibility
      if (!req.user.duesCleared) {
        return res.status(400).json({ error: "Please clear your dues before requesting documents" });
      }

      if (req.user.semester < 2) {
        return res.status(400).json({ error: "You must complete at least 2 semesters to request documents" });
      }

      const validatedData = insertRequestSchema.parse(req.body);
      const request = await storage.createRequest({
        ...validatedData,
        studentId: req.user.id,
        status: "Pending",
      });

      // Send email notifications
      await sendRequestCreatedEmail(req.user, request);
      await sendAdminNotificationEmail(request, req.user);
      
      res.status(201).json(request);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/requests", authMiddleware, async (req, res) => {
    try {
      let requests;
      
      if (req.user.role === "admin") {
        // Admin can see all requests
        requests = await storage.getAllRequests();
        
        // Add student info to each request
        const requestsWithStudents = await Promise.all(
          requests.map(async (request) => {
            const student = await storage.getUser(request.studentId);
            return {
              ...request,
              studentName: student?.name || "Unknown",
              studentEmail: student?.email,
            };
          })
        );
        
        res.json(requestsWithStudents);
      } else {
        // Students can only see their own requests
        requests = await storage.getRequestsByStudent(req.user.id);
        res.json(requests);
      }
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/requests/:id", authMiddleware, async (req, res) => {
    try {
      const request = await storage.getRequest(req.params.id);
      
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }

      // Check permissions
      if (req.user.role !== "admin" && request.studentId !== req.user.id) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      res.json(request);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/requests/:id/status", authMiddleware, requireRole("admin"), async (req, res) => {
    try {
      const validatedData = updateRequestStatusSchema.parse(req.body);
      const request = await storage.getRequest(req.params.id);
      
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }

      const updated = await storage.updateRequest(req.params.id, validatedData);
      
      // Send email notification to student
      const student = await storage.getUser(request.studentId);
      if (student) {
        await sendRequestStatusEmail(student, updated);
      }
      
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/requests/:id/upload", authMiddleware, requireRole("admin"), upload.single("document"), async (req, res) => {
    try {
      const request = await storage.getRequest(req.params.id);
      
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }

      // In a real app, upload file to cloud storage and get URL
      const fileUrl = `/uploads/${req.file.filename}`;
      
      const updated = await storage.updateRequest(req.params.id, {
        issuedDocLink: fileUrl,
        status: "Completed",
      });

      // Send email notification to student
      const student = await storage.getUser(request.studentId);
      if (student) {
        await sendRequestStatusEmail(student, updated);
      }
      
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
