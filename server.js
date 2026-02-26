const express = require("express");
const app = express();

app.use(express.static("public"));

// middleware
const checkTime = (req, res, next) => {
  const date = new Date();
  const day = date.getDay();
  const hour = date.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send("<h1>Site disponible uniquement pendant les heures de travail</h1>");
  }
};

app.use(checkTime);

// routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/home.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/views/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/views/contact.html");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// const express = require("express");
// const app = express();

// // static folder (باش CSS يخدم)
// app.use(express.static("public"));

// // routes
// app.get("/", (req, res) => {
//   res.sendFile(__dirname + "/views/home.html");
// });

// app.get("/services", (req, res) => {
//   res.sendFile(__dirname + "/views/services.html");
// });

// app.get("/contact", (req, res) => {
//   res.sendFile(__dirname + "/views/contact.html");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });