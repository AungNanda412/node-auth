import mongoose from "mongoose";
import express from "express";
import { authRouter } from "./routes/authRouter.js";

const app = express();

// middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// view engine
app.set("view engine", "ejs");

// database connection
const dbURI =
  "mongodb://nami:sugoii123@localhost:27017/node-auth?authSource=admin";
mongoose
  .connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then((result) =>
    app.listen(3000, () => console.log("Server is running on port 3000")),
  )
  .catch((err) => console.log(err));

// routes
app.get("/", (req, res) => res.render("home"));
app.get("/smoothies", (req, res) => res.render("smoothies"));
app.use(authRouter);
