
import dotenv from "dotenv";

dotenv.config();

const { default: app } = await import("./app.js");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`IDEONIX backend running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
});

const shutdown = (signal) => {
    console.log(`${signal} received. Closing server...`);

    server.close((error) => {
        if (error) {
            console.error("Server shutdown failed:", error);
            process.exit(1);
        }

        console.log("IDEONIX server closed successfully");
        process.exit(0);
    });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
    console.error("Unhandled rejection:", reason);

    server.close(() => {
        process.exit(1);
    });
});
