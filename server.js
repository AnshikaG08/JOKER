const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const dns = require("dns") ;
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", require("./routes/auth"));

app.listen(process.env.PORT, () =>
  console.log("Server running on port 5000")
);
