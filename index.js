const express = require('express');

const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);


const connectDB = require('./db');

require('dotenv').config();

const messageRoutes = require("./routes/message");
const notificationRoutes = require("./routes/notification");

const app = express();
app.use(express.json());

//message routes

app.use("/messages", messageRoutes);

//notification routes
app.use("/notifications", notificationRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

connectDB();



