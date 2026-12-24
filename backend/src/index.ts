import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { accountingRouter } from './routes/accountingRoutes';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    service: 'SmartLedger API',
    status: 'healthy',
    accountingEngine: 'Double-Entry Active',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/accounting', accountingRouter);

app.listen(PORT, () => {
  console.log(`SmartLedger API listening on port ${PORT}`);
});
