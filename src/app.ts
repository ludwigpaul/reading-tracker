import express from 'express';
import cors from 'cors';
import bookRoutes from './routes/bookRoutes';
import logger from './utils/logger';

const app = express();

// Enable CORS for requests from your frontend
app.use(cors({ origin: 'http://localhost:3000' }));

app.use(express.json());
app.use('/books', bookRoutes);

app.listen(5000, () => {
    logger.info('Server running on http://localhost:5000');
});
