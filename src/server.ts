import express, { Express } from 'express';
import dotenv from 'dotenv';
import * as middleware from './middleware';
import * as easyRouter from './easy-router';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(middleware.checkApiKey);

app.post('/', easyRouter.processDataHandler);

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
