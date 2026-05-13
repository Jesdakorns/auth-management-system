import cors from 'cors';
import express from 'express';
import { errorResponse } from './common/errors/errorResponse';
import { requestLogger } from './middlewares/requestLogger';
import router from './router';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.use(router);

app.use(errorResponse);

export default app;
