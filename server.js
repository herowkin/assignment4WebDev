require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const authRouter = require('./routes/auth');
const itemsRouter = require('./routes/items');

app.use('/api/auth', authRouter);
app.use('/api/items', itemsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
