// require("dotenv").config();
// const express = require("express");
// const http = require("http");
// const mongoose = require("mongoose")
// const authRoutes = require("./routes/authRoutes")
// const dataRoutes = require("./routes/dataRoutes")
// const cors = require('cors');
// const {Server} = require("socket.io");


// // const crypto = require("crypto");

// const app = express();
// const server = http.createServer(app);


// const io = new Server(server, {
//   cors : {
//     origin : "*"
//   }
// })
// app.use(express.json());


// // const hash = crypto.createHash("sha256")
// // .update("hello123")
// // .digest("hex");

// // console.log(hash);


// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB Connected");

//     server.listen(3000, () => {
//     console.log("Server Running On port 3000");
//     });
//   })
//   .catch((err) => {
//     console.error("DB connection failed", err.message);
//   });

// // app.use(cors({
// //   origin : "http://localhost:5173"
// // }));
// // app.use("/api/auth",authRoutes);
// // app.use("/api/data", dataRoutes);

// // app.get("/", (req,res) => {
// //   res.json({message : "Server is running"})
// // })


// io.on("connection", (socket) => {
//   console.log("A user connected : ", socket.id)

//   socket.on("chatMessage", (data) => {
//     console.log("Message Received", data)
//     socket.emit("chatReply", "Message is received")
//   })

//   socket.on("typing", () => {
//     socket.broadcast.emit("typing");
//   })

//   socket.on("disconnect", () => {
//     console.log("A user disconnected :", socket.id)
//   });
// });

// setInterval (() => {
//   io.emit("serverTime", new Date().toLocaleTimeString());
// },1000)

const express = require("express");
const http = require("http");
const {Server} = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors : {
    origin : "*"
  }
});

let vehicles = {
  "vehicle-1234" : {lat : 12.97, lng : 77.59 },
  "vehicle-456" : {lat : 12.98, lng : 77.60 },
}

function moveVehicle({id}) {
  vehicles.id.lat += (Math.random() -0.5)*0.001;
  vehicles.id.lng += (Math.random() -0.5)*0.001;
}

io.on("connection", (socket) => {
  socket.on("joinVehicle", (vehicleId) => {
    socket.join(vehicleId);
    console.log(`Socket ${socket.id} Joined room ${vehicleId}`);
    socket.emit("locationUpdate", vehicles[vehicleId]);
  })
  console.log("Client connected", socket.id);


  socket.on("disconnect", () => {
  console.log("A user disconnected :", socket.id)
  });
});

setInterval(() => {
  // moveVehicle();

  // console.log("New Location :", vehicleLocation);

  for (let id in vehicles) {
    vehicles[id].lat += (Math.random() -0.5)*0.001;
    vehicles[id].lng += (Math.random() -0.5)*0.001;
  }

}, 500)

server.listen(3000, () => {
  console.log("Server running on port 3000");
})