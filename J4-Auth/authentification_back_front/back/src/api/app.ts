import express from 'express';
import morgan from 'morgan';
import { errorHandlerMiddleware } from './middlewares/error-handler.middleware';
import { jsonApiResponseMiddleware } from './middlewares/json-response.middleware';
import { authRouter } from './routes/auth.routes';
import { projectRouter } from './routes/project.routes';
import helmet from 'helmet';
import cors from "cors";
import cookieParser from 'cookie-parser';

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors({origin: "http://localhost:5173", credentials: true})); // URL/URI du front ; credentials: on accepte les cookie du front
app.use(cookieParser());
app.use(jsonApiResponseMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/projects", projectRouter);

app.use((req, res) => res.jsonError("Not found", 404));
app.use(errorHandlerMiddleware);

export default app;