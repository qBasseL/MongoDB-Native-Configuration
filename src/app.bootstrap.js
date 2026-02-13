import express from "express";
import { DB_URI, PORT } from "../config/config.service.js";
import { authenticateDB } from "./DB/db.connection.js";
import { authRouter, userRouter } from "./modules/index.js";

const bootstrap = async () => {
  const app = express();

  app.use(express.json());
  await authenticateDB()

  app.use('/auth', authRouter)
  app.use('/user', userRouter)

  app.use("{/*dummy}", (req, res, next) => {
    return res.status(404).json({ Message: "Invalid Routing" });
  });

  app.use((err, req, res, next) => {
    const status = err.cause?.status ?? 500;
    return res.status(status).json({
      Message: err.message,
    });
  });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

export default bootstrap;
