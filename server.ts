import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { processBooking, processContactMessage } from "./src/services/serverEmailService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/booking", async (req, res) => {
    try {
      const bookingData = req.body;
      const result = await processBooking(bookingData);
      res.json(result);
    } catch (error) {
      console.error("Booking API Error:", error);
      res.status(500).json({ error: "Failed to process booking" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = req.body;
      const result = await processContactMessage(contactData);
      res.json(result);
    } catch (error) {
      console.error("Contact API Error:", error);
      res.status(500).json({ error: "Failed to process contact message" });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
