const express = require('express');
const dotenv = require("dotenv");
const cors = require("cors")


dotenv.config();
const app = express()
const port = process.env.PORT;


// Middleware
app.use(cors());
app.use(express.json());




app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nextroom Backend is running successfully!",
    timestamp: new Date(),
    version: "1.0.0"
  });
});

app.listen(port, () => {
  console.log(`Nextroom Backend is running on port ${port}`)
})
