//configure dns for mangoDB
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import listingRoutes from "./routes/listingRoutes.js";

const app = express();

// ========== MIDDLEWARE ==========
// ========== DATABASE ==========
// Log every request
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Read JSON request bodies
app.use(express.json());

// Let our React app, on another port, read our answers
app.use(cors());

// ========== ROUTES ==========

app.get("/", (req, res) => {
    res.send("Welcome to ebd bn'b");
});

// Is the API up? Every project has this route
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.use("/api/listings", listingRoutes);

await connectDB();

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});