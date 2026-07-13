const express = require("express");
const cors = require("cors");

const app = express();
const mongoose=require("mongoose");
const dns=require("dns")
dns.setServers(["8.8.8.8", "1.1.1.1"])

const MONGO_URI = "mongodb+srv://EMS:Rishav21@cluster1.gdmzrjt.mongodb.net/?retryWrites=true&w=majority";
console.log("Backend CWD:", process.cwd());
console.log("Mongo URI:", MONGO_URI);

const employeeRoutes = require("./routes/employeeRoutes");

const loggerMiddleware = require("./middleware/loggerMiddleware");


// Middleware
app.use(cors());
app.use(express.json());

app.use(loggerMiddleware);


// Routes

app.use("/employees", employeeRoutes);


app.get("/", (req, res) => {
  res.send("Employee Management API Running");
});

mongoose.connect(MONGO_URI, {
    dbName: "EMS",
  })
  .then(() => {
    console.log("Connected to MongoDB");
    console.log("Mongo connected DB:", mongoose.connection.name);
    app.listen(5000, () => {
      console.log("Server Running on Port 5000");
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });