import experss from 'express';
import { config } from 'dotenv';
config();

import { connectDB } from './config/db.js';
import router from './routes/index.routes.js';

const app = experss()
const PORT = +process.env.PORT;

app.use(experss.json());

await connectDB();

app.use('/api', router)

app.listen(PORT, ()=> console.log('server running on Port:', PORT));
