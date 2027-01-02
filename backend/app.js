
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import healthRoutes from "./src/routes/healthRoutes.js";
import notFound from "./src/middleware/notFound.js";
import errorHandler from "./src/middleware/errorHandler.js";
import personRoutes from "./src/routes/personRoutes.js";
import sourceRoutes from "./src/routes/sourceRoutes.js";
import contentRoutes from "./src/routes/contentRoutes.js";
import ideaRoutes from "./src/routes/ideaRoutes.js";
import topicRoutes from "./src/routes/topicRoutes.js";
import tagRoutes from "./src/routes/tagRoutes.js";
import bookmarkRoutes from "./src/routes/bookmarkRoutes.js";
import collectionRoutes from "./src/routes/collectionRoutes.js";
import commentRoutes from "./src/routes/commentRoutes.js";
import notificationRoutes from "./src/routes/notificationRoutes.js";
import reportRoutes from "./src/routes/reportRoutes.js";
import processingJobRoutes from "./src/routes/processingJobRoutes.js";
import activityLogRoutes from "./src/routes/activityLogRoutes.js";
import contentDuplicateRoutes from "./src/routes/contentDuplicateRoutes.js";
import contentProcessingHistoryRoutes from "./src/routes/contentProcessingHistoryRoutes.js";
import contentQualityCheckRoutes from "./src/routes/contentQualityCheckRoutes.js";
import contentSegmentRoutes from "./src/routes/contentSegmentRoutes.js";
import contentTranslationRoutes from "./src/routes/contentTranslationRoutes.js";
import ideaSegmentRoutes from "./src/routes/ideaSegmentRoutes.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());


app.use(
    cors({
        origin: process.env.CLIENT_URL
            ? process.env.CLIENT_URL.split(",").map(origin => origin.trim())
            : false
    })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

if (process.env.NODE_ENV !== "production") {
    app.use(morgan("dev"));
}

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);

app.use(`/api/${process.env.API_VERSION || "v1"}/health`, healthRoutes);
app.use("/api/health", healthRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/persons`, personRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/sources`, sourceRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/contents`, contentRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/ideas`, ideaRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/topics`, topicRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/tags`, tagRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/bookmarks`, bookmarkRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/collections`, collectionRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/comments`, commentRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/notifications`, notificationRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/reports`, reportRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/processing-jobs`, processingJobRoutes);
app.use(`/api/${process.env.API_VERSION || "v1"}/activity-logs`, activityLogRoutes);
app.use(
    `/api/${process.env.API_VERSION || "v1"}/content-duplicates`,
    contentDuplicateRoutes
);
app.use(
    `/api/${process.env.API_VERSION || "v1"}/content-processing-history`,
    contentProcessingHistoryRoutes
);
app.use(
    `/api/${process.env.API_VERSION || "v1"}/content-quality-checks`,
    contentQualityCheckRoutes
);
app.use(
    `/api/${process.env.API_VERSION || "v1"}/content-segments`,
    contentSegmentRoutes
);

app.use(
    `/api/${process.env.API_VERSION || "v1"}/content-translations`,
    contentTranslationRoutes
);

app.use(
    `/api/${process.env.API_VERSION || "v1"}/idea-segments`,
    ideaSegmentRoutes
);

app.use(notFound);
app.use(errorHandler);

export default app;
