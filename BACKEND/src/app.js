import express from "express";

import cors from "cors";

import helmet from "helmet";

import morgan from "morgan";

import compression from "compression";

import cookieParser from "cookie-parser";

import swaggerUi from "swagger-ui-express";

import swaggerSpec from "./docs/swagger.js";

import sanitizeMiddleware from "./middleware/sanitize.middleware.js";

import routes from "./routes/index.js";

import errorMiddleware from "./middleware/error.middleware.js";

import apiLimiter from "./middleware/rateLimit.middleware.js";

const app = express();

/*
|--------------------------------------------------------------------------
| Security Middlewares
|--------------------------------------------------------------------------
*/

app.use(helmet());

app.use(apiLimiter);

app.use(sanitizeMiddleware);

/*
|--------------------------------------------------------------------------
| CORS Configuration
|--------------------------------------------------------------------------
*/

app.use(
  cors({
    origin:
      "http://localhost:5173",

    credentials: true,
  })
);

/*
|--------------------------------------------------------------------------
| Swagger Docs
|--------------------------------------------------------------------------
*/

app.use(
  "/api-docs",

  swaggerUi.serve,

  swaggerUi.setup(swaggerSpec)
);

/*
|--------------------------------------------------------------------------
| Body Parsers
|--------------------------------------------------------------------------
*/

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
  })
);

/*
|--------------------------------------------------------------------------
| Cookie Parser
|--------------------------------------------------------------------------
*/

app.use(cookieParser());

/*
|--------------------------------------------------------------------------
| Compression
|--------------------------------------------------------------------------
*/

app.use(compression());

/*
|--------------------------------------------------------------------------
| Logger
|--------------------------------------------------------------------------
*/

app.use(morgan("dev"));

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

app.use("/api/v1", routes);

/*
|--------------------------------------------------------------------------
| Root Route
|--------------------------------------------------------------------------
*/

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,

    message:
      "AI HR Recruitment API Running 🚀",
  });
});

/*
|--------------------------------------------------------------------------
| Health Route
|--------------------------------------------------------------------------
*/

app.get(
  "/health",
  (req, res) => {
    res.status(200).json({
      success: true,

      status: "healthy",
    });
  }
);

/*
|--------------------------------------------------------------------------
| Global Error Handler
|--------------------------------------------------------------------------
*/

app.use(errorMiddleware);

export default app;