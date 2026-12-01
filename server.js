//configure dns for mangoDB
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import {connectDB} from "./db.js";
import {
    handleGetAll,
    handleGetOne,
    handleCreate,
    handleUpdate,
    handleDelete,
} from "./controllers/listingController.js";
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
// ========== DATABASE ==========





// ========== ROUTES ==========

app.get("/api/listings", handleGetAll);
app.get("/api/listings/:id", handleGetOne);
app.post("/api/listings", handleCreate);
app.put("/api/listings/:id", handleUpdate);
app.delete("/api/listings/:id", handleDelete);

await connectDB();
app.listen(3000, () => {
 console.log("Server running on http://localhost:3000");
});
