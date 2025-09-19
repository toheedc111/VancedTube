import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArticleSchema, insertGuideSchema, insertFaqSchema, insertDownloadSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Article routes
  app.get("/api/articles", async (req, res) => {
    try {
      const { published, category, featured } = req.query;
      let articles;
      
      if (featured === "true") {
        articles = await storage.getFeaturedArticles();
      } else if (category) {
        articles = await storage.getArticlesByCategory(category as string);
      } else {
        articles = await storage.getArticles(published === "true" ? true : undefined);
      }
      
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch articles" });
    }
  });

  app.get("/api/articles/:slug", async (req, res) => {
    try {
      const article = await storage.getArticle(req.params.slug);
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch article" });
    }
  });

  app.post("/api/articles", async (req, res) => {
    try {
      const validatedData = insertArticleSchema.parse(req.body);
      const article = await storage.createArticle(validatedData);
      res.status(201).json(article);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid article data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create article" });
    }
  });

  // Guide routes
  app.get("/api/guides", async (req, res) => {
    try {
      const { published, androidVersion } = req.query;
      let guides;
      
      if (androidVersion) {
        guides = await storage.getGuidesByAndroidVersion(androidVersion as string);
      } else {
        guides = await storage.getGuides(published === "true" ? true : undefined);
      }
      
      res.json(guides);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch guides" });
    }
  });

  app.get("/api/guides/:slug", async (req, res) => {
    try {
      const guide = await storage.getGuide(req.params.slug);
      if (!guide) {
        return res.status(404).json({ message: "Guide not found" });
      }
      res.json(guide);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch guide" });
    }
  });

  app.post("/api/guides", async (req, res) => {
    try {
      const validatedData = insertGuideSchema.parse(req.body);
      const guide = await storage.createGuide(validatedData);
      res.status(201).json(guide);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid guide data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create guide" });
    }
  });

  // FAQ routes
  app.get("/api/faqs", async (req, res) => {
    try {
      const { category } = req.query;
      const faqs = await storage.getFAQs(category as string);
      res.json(faqs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch FAQs" });
    }
  });

  app.post("/api/faqs", async (req, res) => {
    try {
      const validatedData = insertFaqSchema.parse(req.body);
      const faq = await storage.createFAQ(validatedData);
      res.status(201).json(faq);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid FAQ data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create FAQ" });
    }
  });

  // Download routes
  app.get("/api/downloads", async (req, res) => {
    try {
      const { type, featured } = req.query;
      let downloads;
      
      if (featured === "true") {
        downloads = await storage.getFeaturedDownloads();
      } else {
        downloads = await storage.getDownloads(type as string);
      }
      
      res.json(downloads);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch downloads" });
    }
  });

  app.post("/api/downloads", async (req, res) => {
    try {
      const validatedData = insertDownloadSchema.parse(req.body);
      const download = await storage.createDownload(validatedData);
      res.status(201).json(download);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid download data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create download" });
    }
  });

  // Analytics tracking endpoint
  app.post("/api/analytics/track", async (req, res) => {
    try {
      const { event, category, label, value } = req.body;
      // Log analytics events for server-side tracking
      console.log(`Analytics: ${event} - ${category} - ${label} - ${value}`);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to track event" });
    }
  });

  // Sitemap endpoint
  app.get("/api/sitemap", async (req, res) => {
    try {
      const articles = await storage.getArticles(true);
      const guides = await storage.getGuides(true);
      
      const urls = [
        { url: "/", priority: 1.0, changefreq: "daily" },
        { url: "/download", priority: 0.9, changefreq: "weekly" },
        { url: "/features", priority: 0.8, changefreq: "weekly" },
        { url: "/guides", priority: 0.8, changefreq: "weekly" },
        { url: "/comparison", priority: 0.7, changefreq: "monthly" },
        { url: "/blog", priority: 0.7, changefreq: "daily" },
        ...articles.map(article => ({
          url: `/blog/${article.slug}`,
          priority: 0.6,
          changefreq: "weekly",
          lastmod: article.updatedAt
        })),
        ...guides.map(guide => ({
          url: `/guides/${guide.slug}`,
          priority: 0.6,
          changefreq: "monthly",
          lastmod: guide.updatedAt
        }))
      ];
      
      res.json(urls);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate sitemap" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
