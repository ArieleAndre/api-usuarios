const express = require ('express');
const connectDB = require('./config/db');

const app = express();

connectDB();
app.use(express.json());

const userRoutes = require('./routes/auth'); 
app.use('/api/users', userRoutes);


const PORT = 5000;
app.listen(PORT, () => console.log(`servidor rodando na porta ${PORT}`));