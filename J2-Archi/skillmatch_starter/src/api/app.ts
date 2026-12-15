import express from 'express';
import { projectRoutes } from './routes/project.routes';
import { JsonApiResponseMiddleware } from './middlewares/json-api-response.middleware';
import { errorHandlerMiddleware } from './middlewares/error-handler.middleware';

const app = express();

app.use(JsonApiResponseMiddleware); // ATTENTION: Il doit être en 1ère position
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use(projectRoutes);

app.use((req, res) => res.jsonError("Not found", 404)); 
app.use(errorHandlerMiddleware); // EN DERNIER (il attrape toutes les erreurs)
// ######## RIEN EN DESSOUS ###########
export default app;