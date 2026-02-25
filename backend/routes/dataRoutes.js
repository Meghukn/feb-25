const protect = require("../middleware/authMiddleware.js");
// const {route} = require("./authRoutes.js")
const express = require("express");


const router = express.Router();

router.get("/profile", protect , async(req,res) => {
  res.json({
    message : "Protected Route",
    user : req.user
  })
})

router.get("/fleet",protect, (req,res) => {
  res.json({
    message : "Fleet data accessed",
    user : req.user,
    vehicles : ["Car 1","Car 2", "Car 3", "Car 4", "Car 5", "Car 6"]
  });
});

router.get("/dashboard",protect, (req,res) => {
  res.json({
    message : "Welcom to Dashboard",
    user : req.user,
  });
});

module.exports = router;
