import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import express from "express";
import cors from "cors";

import githubRoutes from "./routes/githubRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/github", githubRoutes);

app.get("/", (req, res) => {
  res.send("GitHub Connector API is running...");
});

const PORT = process.env.PORT || 5000;
console.log("TOKEN:", process.env.GITHUB_TOKEN);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});