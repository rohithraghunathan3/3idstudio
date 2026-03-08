import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import multer from "multer";
import cors from "cors";
import sharp from "sharp";

const app = express();
const PORT = 3000;
const DATA_FILE = path.resolve("./data.json");

// Initial data if not exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    projects: [
      {
        id: "1",
        title: "The Obsidian Tower",
        location: "Business Bay, Dubai",
        year: "2025",
        image: "https://picsum.photos/seed/arch1/1200/1600",
        category: "Residential"
      },
      {
        id: "2",
        title: "Al-Maktoum Cultural Hub",
        location: "Jumeirah, Dubai",
        year: "2024",
        image: "https://picsum.photos/seed/arch2/1200/1600",
        category: "Public"
      },
      {
        id: "3",
        title: "Skyline Executive Villas",
        location: "Palm Jumeirah",
        year: "2026",
        image: "https://picsum.photos/seed/arch3/1200/1600",
        category: "Luxury Living"
      },
      {
        id: "4",
        title: "The Emerald Plaza",
        location: "DIFC, Dubai",
        year: "2023",
        image: "https://picsum.photos/seed/arch4/1200/1600",
        category: "Commercial"
      },
      {
        id: "5",
        title: "Oasis Wellness Resort",
        location: "Al Ain, UAE",
        year: "2025",
        image: "https://picsum.photos/seed/arch5/1200/1600",
        category: "Hospitality"
      }
    ],
    content: {
      executiveMandateImage: "https://picsum.photos/seed/mandate/1200/1600",
      executiveMandateTitle: "Executive Mandate",
      executiveMandateSubtitle: "Design Management",
      conceptSpecialistText: "I’m Rohith Raghunathan, an Interior Designer and Concept Specialist with over 14 years of experience shaping thoughtful interior environments.\n\nBased in Dubai, I work across residential, hospitality, and commercial projects, combining creative design thinking with technical expertise to deliver exceptional results.\n\nMy approach focuses on breathing life into design concepts through strategic management, meticulous attention to detail, and a deep understanding of client aspirations.",
      conceptSpecialistImages: [
        "https://picsum.photos/seed/interior1/800/1000",
        "https://picsum.photos/seed/interior2/800/800",
        "https://picsum.photos/seed/interior3/800/800",
        "https://picsum.photos/seed/interior4/800/1000"
      ],
      executiveProjectsText: "A systematic approach to architectural excellence, ensuring every project is delivered with surgical precision and uncompromising luxury standards.",
      heroContent: {
        tagline: "Interior Design Management Executive",
        name: "ROHITH RAGHUNATHAN",
        subtagline: "Breathing life in Design Concepts",
        credentials: [
          "Master of Arts in Interior Design (M.A.I.D) - Manipal Dubai",
          "U.S. Green Building Council (LEED® Green Associate™)",
          "Project Management Institute™ (PMP)®",
          "Professional Certified Vastu Consultant (Academy of Vedic Vidya)",
          "Next-Gen Innovation: AI and Design Thinking And Innovation - IIT Bombay"
        ]
      },
      documents: [
        { id: "1", title: "Professional Portfolio 2025", url: "#", type: "PDF" },
        { id: "2", title: "Executive CV", url: "#", type: "PDF" }
      ],
      socialLinks: {
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com"
      },
      contactInfo: {
        phone: "+971 50 507 6760",
        email: "info@3idstudio.com",
        location: "Dubai, UAE",
        headline: "Ready to Orchestrate Your Next Masterpiece?",
        subheadline: "Currently accepting executive design management mandates for ultra-luxury developments in the MENA region."
      },
      careerChronology: [
        {
          id: "1",
          period: "2025 — PRESENT",
          company: "SAMANA - Property Developer",
          location: "Dubai, UAE",
          role: "Design Manager (Interior Design)",
          bullets: [
            "Directing interior strategy for premium residential skyscraper projects.",
            "Ensuring project alignment with ROI goals and luxury brand standards.",
            "Reporting directly to executive leadership on design milestones and delivery."
          ]
        },
        {
          id: "2",
          period: "2020 — 2025",
          company: "SOBHA - Property Developer",
          location: "Dubai, UAE",
          role: "Assistant Manager (Interior Design)",
          bullets: [
            "Led design management for Sobha Seahaven Towers and Hartland Mansions.",
            "Coordinated multi-disciplinary teams through P.N.C Architects.",
            "Managed the procurement lifecycle for high-end interior finishes."
          ]
        },
        {
          id: "3",
          period: "2009 — 2018",
          company: "Hashoo - Hospitality Developer",
          location: "Dubai, UAE",
          role: "SENIOR INTERIOR DESIGNER",
          bullets: [
            "Liaise with internal teams, including operations, development, and marketing, to ensure that design objectives support the overall business strategy.",
            "Manage external consultants, ensuring that their work aligns with project timelines and quality expectations.",
            "Serve as the primary contact for all design-related matters, providing leadership and direction throughout the project lifecycle."
          ]
        },
        {
          id: "4",
          period: "2005 — 2009",
          company: "DECORPOINT - Interior Consultancy",
          location: "Dubai, UAE",
          role: "INTERIOR DESIGNER",
          bullets: [
            "Manage design of residential Highrise apartment building project from concept to completion.",
            "Find, Pre-qualify & manage external design agencies, and ensure they operate within the company design parameters.",
            "High level design orientated professional with ability to not only manage a team of in-house."
          ]
        }
      ],
      executiveProjectLists: {
        hospitality: [
          { name: "Khalidiya Palace Hotel", location: "Abu Dhabi, U.A.E" },
          { name: "Jumeirah Rotana Hotel", location: "Dubai, U.A.E" },
          { name: "One to One Hotel", location: "Abu Dhabi, U.A.E" },
          { name: "Intercontinental Hotel", location: "Doha, Qatar" },
          { name: "Sanctuary Hotel", location: "Abu Dhabi, UAE" },
          { name: "PC Tripoli hotel", location: "Tripoli, Libya" },
          { name: "Grand Corniche Hotel", location: "Abu Dhabi, UAE" },
          { name: "Al Wahda Hotel", location: "Abu Dhabi, UAE" },
          { name: "Marriott Hotel", location: "Islamabad" },
          { name: "Marriott Hotel", location: "Karachi" },
          { name: "Pearl Continental Hotel", location: "Bhurban" }
        ],
        residential: [
          { name: "Emirates Hills Aries Villa", location: "Dubai, U.A.E" },
          { name: "Emirates Hills Kalwani Villa", location: "Dubai, U.A.E" },
          { name: "Hashoo Chairman Villa", location: "Dubai, U.A.E" },
          { name: "Emirates Hills Sobha", location: "Dubai, U.A.E" },
          { name: "Jumeirah Living Apartment", location: "Dubai" },
          { name: "Sobha Seahaven", location: "Dubai" },
          { name: "Sobha Creek Vista", location: "Dubai" },
          { name: "Sobha Waves Tower", location: "Dubai" },
          { name: "Sobha Skyscape Towers H2", location: "Dubai" },
          { name: "Sobha Riverside crest Towers H2", location: "Dubai" },
          { name: "Sobha S Tower", location: "Dubai" }
        ],
        commercial: [
          { name: "Sobha Corporate Office", location: "Dubai" },
          { name: "Sobha Experience Center", location: "Dubai" },
          { name: "Sobha Sales Gallery", location: "Dubai" },
          { name: "Hashoo Group HQ", location: "Islamabad" },
          { name: "PC Hotel Corporate Office", location: "Karachi" }
        ]
      }
    }
  }, null, 2));
}

// Ensure uploads directory exists
if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads", { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Multer setup for uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!fs.existsSync("./uploads")) fs.mkdirSync("./uploads");
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// API Routes
app.get("/api/projects", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  res.json(data.projects);
});

app.get("/api/content", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  res.json(data.content || {});
});

app.post("/api/content", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  // Deep merge for content to avoid losing nested fields
  const merge = (target: any, source: any) => {
    for (const key of Object.keys(source)) {
      if (source[key] instanceof Object && !Array.isArray(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} });
        merge(target[key], source[key]);
      } else {
        Object.assign(target, { [key]: source[key] });
      }
    }
    return target;
  };
  
  data.content = merge(data.content || {}, req.body);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json(data.content);
});

app.post("/api/projects", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  const newProject = { ...req.body, id: Date.now().toString() + Math.random().toString(36).substr(2, 9) };
  data.projects.push(newProject);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json(newProject);
});

app.post("/api/projects/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  const index = data.projects.findIndex((p: any) => p.id === req.params.id);
  if (index !== -1) {
    data.projects[index] = { ...data.projects[index], ...req.body };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(data.projects[index]);
  } else {
    res.status(404).json({ error: "Project not found" });
  }
});

app.delete("/api/projects/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  data.projects = data.projects.filter((p: any) => p.id !== req.params.id);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.sendStatus(204);
});

app.post("/api/upload", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded." });
  
  const ext = path.extname(req.file.originalname).toLowerCase();
  const isImage = [".jpg", ".jpeg", ".png", ".webp"].includes(ext);
  let finalUrl = `/uploads/${req.file.filename}`;
  let finalSize = req.file.size;

  if (isImage) {
    try {
      const optimizedName = `opt-${Date.now()}-${req.file.originalname.split('.')[0]}.webp`;
      const optimizedPath = path.join("./uploads", optimizedName);
      
      await sharp(req.file.path)
        .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(optimizedPath);
      
      // Optionally delete original file
      fs.unlinkSync(req.file.path);
      
      finalUrl = `/uploads/${optimizedName}`;
      const stats = fs.statSync(optimizedPath);
      finalSize = stats.size;
    } catch (err) {
      console.error("Image optimization failed:", err);
      // Fallback to original if optimization fails
    }
  }

  res.json({ 
    url: finalUrl,
    name: req.file.originalname,
    size: finalSize,
    type: isImage ? "WEBP" : ext.toUpperCase().replace(".", "")
  });
});

app.post("/api/login", (req, res) => {
  const { password } = req.body;
  // Simple password for demo
  if (password === "admin123") {
    res.json({ success: true, token: "demo-token" });
  } else {
    res.status(401).json({ success: false });
  }
});

// Error handler for API routes
app.use("/api", (err: any, req: any, res: any, next: any) => {
  console.error("API Error:", err);
  res.status(err.status || 500).json({ 
    error: err.message || "Internal Server Error",
    details: process.env.NODE_ENV !== "production" ? err : undefined
  });
});

// Vite middleware for development
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static("dist"));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve("dist/index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
