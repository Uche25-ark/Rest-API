const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json()); // To parse JSON bodies

// Routes
app.use("/api/products", productRoutes);

// Test endpoint
app.get("/", (req, res) => {
  res.send("API is working");
});

// MongoDB Atlas connection
mongoose.connect(
  "mongodb+srv://ucheadmin1999_db_user:admin%401234@cluster0.kxrxvre.mongodb.net/e-commerce"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("MongoDB connection error:", err));


// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
