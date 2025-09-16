import express from 'express';
import bookRoutes from './routes/bookRoutes';
import logger from './utils/logger';

const app = express();
app.use(express.json());

app.use('/books', bookRoutes);

app.listen(3000, () => {
    logger.info('Server running on http://localhost:3000');
});