import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertSessionSchema, insertCommunityPostSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByEmail(userData.email);
      
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await storage.createUser(userData);
      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(400).json({ message: "Invalid user data", error });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(400).json({ message: "Login failed", error });
    }
  });

  // User routes
  app.get("/api/users", async (req, res) => {
    const users = await storage.getAllUsers();
    const sanitizedUsers = users.map(user => ({ ...user, password: undefined }));
    res.json(sanitizedUsers);
  });

  app.get("/api/users/:id", async (req, res) => {
    const user = await storage.getUser(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ ...user, password: undefined });
  });

  app.patch("/api/users/:id", async (req, res) => {
    try {
      const updates = req.body;
      const user = await storage.updateUser(req.params.id, updates);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ ...user, password: undefined });
    } catch (error) {
      res.status(400).json({ message: "Update failed", error });
    }
  });

  // Session routes
  app.get("/api/sessions", async (req, res) => {
    const sessions = await storage.getAllSessions();
    res.json(sessions);
  });

  app.get("/api/sessions/user/:userId", async (req, res) => {
    const sessions = await storage.getSessionsByUser(req.params.userId);
    res.json(sessions);
  });

  app.post("/api/sessions", async (req, res) => {
    try {
      const sessionData = insertSessionSchema.parse(req.body);
      const session = await storage.createSession(sessionData);
      res.json(session);
    } catch (error) {
      res.status(400).json({ message: "Invalid session data", error });
    }
  });

  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const updates = req.body;
      const session = await storage.updateSession(req.params.id, updates);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Update user stats if session is completed
      if (updates.status === "completed") {
        const teacher = await storage.getUser(session.teacherId);
        const learner = await storage.getUser(session.learnerId);

        if (teacher) {
          await storage.updateUser(session.teacherId, {
            credits: teacher.credits + session.creditsEarned,
            xp: teacher.xp + session.xpEarned,
            totalSessions: teacher.totalSessions + 1,
            skillsTaught: teacher.skillsTaught + 1,
          });
        }

        if (learner) {
          await storage.updateUser(session.learnerId, {
            credits: learner.credits - 1,
            xp: learner.xp + Math.floor(session.xpEarned / 2),
            totalSessions: learner.totalSessions + 1,
            skillsLearned: learner.skillsLearned + 1,
          });
        }
      }

      res.json(session);
    } catch (error) {
      res.status(400).json({ message: "Update failed", error });
    }
  });

  // Community routes
  app.get("/api/community/posts", async (req, res) => {
    const posts = await storage.getCommunityPosts();
    res.json(posts);
  });

  app.post("/api/community/posts", async (req, res) => {
    try {
      const postData = insertCommunityPostSchema.parse(req.body);
      const post = await storage.createCommunityPost(postData);
      res.json(post);
    } catch (error) {
      res.status(400).json({ message: "Invalid post data", error });
    }
  });

  // Store routes
  app.get("/api/store/items", async (req, res) => {
    const items = await storage.getStoreItems();
    res.json(items);
  });

  app.post("/api/store/purchase", async (req, res) => {
    try {
      const { userId, itemId } = req.body;
      const user = await storage.getUser(userId);
      const item = await storage.getStoreItem(itemId);

      if (!user || !item) {
        return res.status(404).json({ message: "User or item not found" });
      }

      if (item.type === "credits" && item.credits) {
        await storage.updateUser(userId, {
          credits: user.credits + item.credits,
        });
      }

      res.json({ message: "Purchase successful", credits: user.credits + (item.credits || 0) });
    } catch (error) {
      res.status(400).json({ message: "Purchase failed", error });
    }
  });

  // Leaderboard route
  app.get("/api/leaderboard", async (req, res) => {
    const users = await storage.getAllUsers();
    const leaderboard = users
      .map(user => ({ ...user, password: undefined }))
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 50);
    res.json(leaderboard);
  });

  const httpServer = createServer(app);
  return httpServer;
}
