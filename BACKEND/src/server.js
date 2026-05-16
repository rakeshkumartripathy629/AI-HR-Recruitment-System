import http from "http";

import app from "./app.js";

import connectDB from "./config/db.js";

import env from "./config/env.js";

import { initSocket } from "./config/socket.js";

const PORT = env.PORT || 5000;

let server;

const startServer = async () => {
  try {
    console.log(
      "🚀 Starting AI HR Backend..."
    );

    /*
    |--------------------------------------------------------------------------
    | Connect MongoDB
    |--------------------------------------------------------------------------
    */

    await connectDB();

    console.log(
      "✅ MongoDB Connected"
    );

    /*
    |--------------------------------------------------------------------------
    | Create HTTP Server
    |--------------------------------------------------------------------------
    */

    server =
      http.createServer(app);

    /*
    |--------------------------------------------------------------------------
    | Initialize Socket.IO
    |--------------------------------------------------------------------------
    */

    initSocket(server);

    console.log(
      "✅ Socket Initialized"
    );

    /*
    |--------------------------------------------------------------------------
    | Start Server
    |--------------------------------------------------------------------------
    */

    server.listen(PORT, () => {
      console.log(
        `🚀 Server running on port ${PORT}`
      );

      console.log(
        `🌍 http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.log(
      "❌ SERVER START ERROR"
    );

    console.log(error);

    process.exit(1);
  }
};

startServer();

/*
|--------------------------------------------------------------------------
| Graceful Shutdown
|--------------------------------------------------------------------------
*/

process.on("SIGINT", () => {
  console.log(
    "🛑 SIGINT received. Shutting down server..."
  );

  server.close(() => {
    console.log(
      "✅ Server closed"
    );

    process.exit(0);
  });
});

process.on("SIGTERM", () => {
  console.log(
    "🛑 SIGTERM received. Shutting down server..."
  );

  server.close(() => {
    console.log(
      "✅ Server closed"
    );

    process.exit(0);
  });
});