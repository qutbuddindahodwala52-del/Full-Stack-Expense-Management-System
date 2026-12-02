const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// 1. Load Config & Connect DB
dotenv.config();
connectDB();

const app = express();

// 2. Middleware
app.use(cors());
app.use(express.json());

// 3. Routes
// Note: We use /api/v1 as the base path
app.use("/api/v1/users", require("./routes/auth"));
app.use("/api/v1/transactions", require("./routes/transactions"));

// 4. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 