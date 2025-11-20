const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://fahadfaraz9ok_db_user:fahad24@cluster0.capvfri.mongodb.net/?appName=Cluster0"
  )
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log("MongoDB connection error:");
  });
}


module.exports = connectDB;
