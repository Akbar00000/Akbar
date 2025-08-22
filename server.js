import express from "express";
import courseRoutes from "./routes/courseRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json("Salom Akbardan")
});


app.use("/auth", authRoutes);


app.use("/courses", courseRoutes);

app.listen(3000, () => {
  console.log(" Server is running at http://localhost:3000 ");
});

