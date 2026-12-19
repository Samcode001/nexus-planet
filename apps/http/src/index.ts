import dotenv from "dotenv";
dotenv.config();
import "dotenv/config";
import express from "express";
import { router } from "./routes/v1";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./routes/v1/userRoutes";
import chatRouter from "./routes/v1/chatRouter";
// import { userRouter } from "./routes/user.route";
// import { errorHandler } from "./middlewares/errorHandler";

const app = express();
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
  // "http://localhost:5173",
  // "http://192.168.1.3:5173",
  process.env.CLIENT_ORIGIN,
   "https://nexusplanet.online",
  "https://www.nexusplanet.online",
];
// console.log(process.env.CLIENT_ORIGIN);
// app.use(
//   cors({
//     origin: process.env.CLIENT_ORIGIN,
//     credentials: true,
//   })
// );

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins?.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not Allowed by CORS"));
      }
    },
    credentials: true,
  }),
);
app.get("/", (_, res) => {
  res.send("<h1>Hello World</h1>");
});
app.use("/api/auth", router);
app.use("/api/user", userRouter);
app.use("/api/chat", chatRouter);

// app.use(errorHandler);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
