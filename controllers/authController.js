import { User } from "../models/User.js";
import { signupService } from "../services/authServices.js";

const handleErrors = (err) => {
  console.log(err.message, err.code);
  let errors = { email: "", password: "" };

  //duplicate emails error
  if (err.code === 11000) {
    errors.email = "Email is already registered";
    return errors;
  }

  //validation errors
  if (err.message.includes("user validation failed")) {
    Object.values(err.errors).forEach(({ properties }) => {
      errors[properties.path] = properties.message;
    });
  }

  return errors;
};

export const login_get = async (req, res) => {
  res.render("login");
};

export const login_post = async (req, res) => {
  res.render("user login");
};

export const signup_get = async (req, res) => {
  res.render("signup");
};

export const signup_post = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await signupService(email, password);
    res.status(201).json(user);
  } catch (err) {
    const errors = handleErrors(err);
    res.status(400).json({ errors });
  }
};
