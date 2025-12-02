const express = require('express')
const cors = require('cors')
const cookierParser = require('cookie-parser')

const app = express()

app.use(express.json())
app.use(cookierParser())

const allowedOrigins = ['http://localhost:5174', 'https://agecare-frontend.vercel.app'];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());

app.get('/', (req, res) =>  {
    res.send('Hello from agecare backend...')
})

//routes
const authRoutes = require('./routes/authRoutes')
const emergencyRoutes = require('./routes/emergencyRoutes')
const userRoutes = require('./routes/userRoutes')
const reviewRoutes = require('./routes/reviewRoutes');
const chatRoutes = require('./routes/chatRoutes');

app.use('/auth', authRoutes)
app.use('/emergency', emergencyRoutes)
app.use('/user', userRoutes)
app.use('/review', reviewRoutes);
app.use('/chat', chatRoutes);

module.exports = app