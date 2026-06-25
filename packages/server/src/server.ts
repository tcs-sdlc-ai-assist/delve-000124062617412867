import app from "./app";
import config from "./config";

const server = app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});

process.on("uncaughtException", (err: Error) => {
  console.error("Uncaught exception:", err);
  server.close(() => {
    process.exit(1);
  });
});

process.on("unhandledRejection", (reason: unknown) => {
  console.error("Unhandled rejection:", reason);
  server.close(() => {
    process.exit(1);
  });
});
