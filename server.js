//configure dns for mangoDB
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import {connectDB} from "./db.js";
import {
    getAllListings,
    getListingById,
    addListing,
    updateListing,
    removeListing,
} from "./models/Listing.js";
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



// ========== CONTROLLERS ==========

async function handleGetAll(req, res) {
    res.json(await getAllListings());
}

async function handleGetOne(req, res) {
    const listing = await getListingById(req.params.id);

    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
}

async function handleCreate(req, res) {
    const data = req.body || {};

    if (!data.title || !data.pricePerNight) {
        return res.status(400).json({
            error: "title and pricePerNight are required"
        });
    }

    res.status(201).json(await addListing(data));
}

async function handleUpdate(req, res) {
    const data = req.body || {};

    if (!data.title || !data.pricePerNight) {
        return res.status(400).json({
            error: "title and pricePerNight are required"
        });
    }

    const listing = await updateListing(req.params.id, data);

    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
}

async function handleDelete(req, res) {
    const listing = await removeListing(req.params.id);

    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }

    res.status(204).end();
}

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
