import { type User, type InsertUser, type Session, type InsertSession, type CommunityPost, type InsertCommunityPost, type StoreItem, type InsertStoreItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  
  // Sessions
  getSession(id: string): Promise<Session | undefined>;
  getSessionsByUser(userId: string): Promise<Session[]>;
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined>;
  getAllSessions(): Promise<Session[]>;
  
  // Community Posts
  getCommunityPost(id: string): Promise<CommunityPost | undefined>;
  getCommunityPosts(): Promise<CommunityPost[]>;
  createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost>;
  updateCommunityPost(id: string, updates: Partial<CommunityPost>): Promise<CommunityPost | undefined>;
  
  // Store Items
  getStoreItem(id: string): Promise<StoreItem | undefined>;
  getStoreItems(): Promise<StoreItem[]>;
  createStoreItem(item: InsertStoreItem): Promise<StoreItem>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private sessions: Map<string, Session>;
  private communityPosts: Map<string, CommunityPost>;
  private storeItems: Map<string, StoreItem>;

  constructor() {
    this.users = new Map();
    this.sessions = new Map();
    this.communityPosts = new Map();
    this.storeItems = new Map();
    this.initializeDummyData();
  }

  private initializeDummyData() {
    // Sample users
    const sampleUsers: User[] = [
      {
        id: "user1",
        username: "alex_chen",
        email: "alex@skillswap.com",
        password: "hashedpassword",
        displayName: "Alex Chen",
        profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
        bio: "Full Stack Developer passionate about teaching React and Node.js",
        level: 12,
        xp: 1240,
        credits: 24,
        streak: 7,
        skillsOffered: ["React", "Node.js", "JavaScript", "TypeScript", "Python"],
        skillsWanted: ["UI/UX Design", "Machine Learning", "DevOps"],
        badges: ["7-Day Streak", "5-Star Teacher", "Level 12"],
        totalSessions: 47,
        skillsTaught: 8,
        skillsLearned: 12,
        rating: 47,
        isPremium: false,
        createdAt: new Date(),
      },
      {
        id: "user2",
        username: "sarah_johnson",
        email: "sarah@skillswap.com",
        password: "hashedpassword",
        displayName: "Sarah Johnson",
        profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b786",
        bio: "React Expert with 5+ years experience in frontend development",
        level: 15,
        xp: 2450,
        credits: 32,
        streak: 12,
        skillsOffered: ["React", "JavaScript", "TypeScript", "CSS", "HTML"],
        skillsWanted: ["Python", "Django", "Backend Development"],
        badges: ["Master Teacher", "React Expert", "Level 15"],
        totalSessions: 89,
        skillsTaught: 15,
        skillsLearned: 8,
        rating: 89,
        isPremium: true,
        createdAt: new Date(),
      }
    ];

    sampleUsers.forEach(user => this.users.set(user.id, user));

    // Sample sessions
    const sampleSessions: Session[] = [
      {
        id: "session1",
        teacherId: "user2",
        learnerId: "user1",
        skill: "React Hooks",
        title: "Learn React Hooks",
        description: "Deep dive into useState, useEffect, and custom hooks",
        scheduledAt: new Date(Date.now() + 3600000), // 1 hour from now
        duration: 60,
        status: "pending",
        rating: null,
        feedback: null,
        creditsEarned: 1,
        xpEarned: 10,
        createdAt: new Date(),
      }
    ];

    sampleSessions.forEach(session => this.sessions.set(session.id, session));

    // Sample store items
    const sampleStoreItems: StoreItem[] = [
      {
        id: "item1",
        name: "Starter Pack",
        description: "Perfect for trying out new skills",
        type: "credits",
        credits: 5,
        price: 499,
        isPopular: false,
        createdAt: new Date(),
      },
      {
        id: "item2",
        name: "Growth Pack",
        description: "Great value for regular learners",
        type: "credits",
        credits: 15,
        price: 1299,
        isPopular: true,
        createdAt: new Date(),
      }
    ];

    sampleStoreItems.forEach(item => this.storeItems.set(item.id, item));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      level: 1,
      xp: 0,
      credits: 10,
      streak: 0,
      skillsOffered: insertUser.skillsOffered || [],
      skillsWanted: insertUser.skillsWanted || [],
      badges: [],
      totalSessions: 0,
      skillsTaught: 0,
      skillsLearned: 0,
      rating: 0,
      isPremium: false,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Session methods
  async getSession(id: string): Promise<Session | undefined> {
    return this.sessions.get(id);
  }

  async getSessionsByUser(userId: string): Promise<Session[]> {
    return Array.from(this.sessions.values()).filter(
      session => session.teacherId === userId || session.learnerId === userId
    );
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const id = randomUUID();
    const session: Session = {
      ...insertSession,
      id,
      status: "pending",
      rating: null,
      feedback: null,
      creditsEarned: 1,
      xpEarned: 10,
      createdAt: new Date(),
      description: insertSession.description || null,
    };
    this.sessions.set(id, session);
    return session;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session | undefined> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    
    const updatedSession = { ...session, ...updates };
    this.sessions.set(id, updatedSession);
    return updatedSession;
  }

  async getAllSessions(): Promise<Session[]> {
    return Array.from(this.sessions.values());
  }

  // Community post methods
  async getCommunityPost(id: string): Promise<CommunityPost | undefined> {
    return this.communityPosts.get(id);
  }

  async getCommunityPosts(): Promise<CommunityPost[]> {
    return Array.from(this.communityPosts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createCommunityPost(insertPost: InsertCommunityPost): Promise<CommunityPost> {
    const id = randomUUID();
    const post: CommunityPost = {
      ...insertPost,
      id,
      likes: 0,
      comments: 0,
      createdAt: new Date(),
      imageUrl: insertPost.imageUrl || null,
    };
    this.communityPosts.set(id, post);
    return post;
  }

  async updateCommunityPost(id: string, updates: Partial<CommunityPost>): Promise<CommunityPost | undefined> {
    const post = this.communityPosts.get(id);
    if (!post) return undefined;
    
    const updatedPost = { ...post, ...updates };
    this.communityPosts.set(id, updatedPost);
    return updatedPost;
  }

  // Store item methods
  async getStoreItem(id: string): Promise<StoreItem | undefined> {
    return this.storeItems.get(id);
  }

  async getStoreItems(): Promise<StoreItem[]> {
    return Array.from(this.storeItems.values());
  }

  async createStoreItem(insertItem: InsertStoreItem): Promise<StoreItem> {
    const id = randomUUID();
    const item: StoreItem = {
      ...insertItem,
      id,
      createdAt: new Date(),
      credits: insertItem.credits || null,
      isPopular: insertItem.isPopular || false,
    };
    this.storeItems.set(id, item);
    return item;
  }
}

export const storage = new MemStorage();
