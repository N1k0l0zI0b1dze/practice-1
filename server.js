import dotenv from "dotenv";
import express from "express";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Server is running " });
});

app.get("/my-hobby", (req, res) => {
  res.json({ hobby: "Jiu-jitsu, coding and making lots of money " });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
