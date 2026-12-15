import express from 'express';
import { projectRoutes } from './routes/project.routes';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use(projectRoutes);

export default app;