import express from "express";
import { PORT } from "../config/config.service.js";

const bootstrap = async () => {
  const app = express();

  app.use(express.json());

  app.use("{/*dummy}", (req, res, next) => {
    return res.status(404).json({ Message: "Invalid Routing" });
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  })
};

export default bootstrap;
