import jwt from "jsonwebtoken";
import User from "../Models/UserModel.js";
import { SendCookie } from "../utils/SendCookie.js";
import bcrypt from "bcrypt";
import { response } from "express";
import { renameSync, unlinkSync } from "fs";
import { uptime } from "process";
const maxage = 3 * 24 * 60 * 60 * 1000;
const createToken = (email, userid) => {
  return jwt.sign({ email: email, userid: userid }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
};
export const signup = async (req, res, next) => {
  try {
    const { email, password, confirmPassword } = req.body;
    console.log(email, password, confirmPassword);

    if (!email || !password) {
      return res.status(400).send("email and Password is required");
    }
    const user = await User.create({ email, password });
    console.log("user created:", user);

    const token = createToken(email, user._id);
    SendCookie(res, token, user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message, stack: err.stack });
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send("email and Password is required");
    }
    const user = await User.findOne({ email });
    console.log(user.password);
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (passwordMatch && user.email) {
      const token = createToken(email, user._id);
      console.log("login successful");
      SendCookie(res, token, user);
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const GetDetail = async (req, res, next) => {
  try {
    const { userid } = req.user;
    const user = await User.findById(userid);
    return res.status(200).json({
      user: {
        id: user._id,
        email: user.email,
        profileSetup: user.profileSetup,
        FirstName: user.FirstName,
        LastName: user.LastName,
        Image: user.image,
        Color: user.color,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const UpdateProfile = async (req, res, next) => {
  try {
    const { userid } = req.user;
    const { firstName, lastName, selectedColor } = req.body;
    console.log("uPDATED PROFILE IS ", firstName, lastName, selectedColor);
    if (!firstName || !lastName) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const user = await User.findByIdAndUpdate(
      userid,
      {
        profileSetup: true,
        FirstName: firstName,
        LastName: lastName,
      },
      { new: true }
    );

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const ImageUploadRoute = async (req, res, next) => {
  try {
    const { userid } = req.user;
    console.log(req.file);
    if (!req.file) {
      return res.status(400).send("file is required");
    }

    const date = Date.now();
    let fileName = "uploads/profiles/" + date + req.file.originalname;

    renameSync(req.file.path, fileName);

    const UploadImageUser = await User.findByIdAndUpdate(
      userid,
      {
        image: fileName,
      },
      {
        new: true,
        runValidators: true,
      }
    );
    return res.status(200).json({ image: UploadImageUser.image });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const RemoveImage = async (req, res, next) => {
  try {
    const { userid } = req.user;
    console.log(req.file);
    if (!req.file) {
      return res.status(400).send("file is required");
    }

    const date = Date.now();
    let fileName = "uploads/profiles/" + date + req.file.originalname;

    renameSync(req.file.path, fileName);

    const UploadImageUser = await User.findByIdAndUpdate(
      userid,
      {
        image: fileName,
      },
      {
        new: true,
        runValidators: true,
      }
    );
    return res.status(200).json({ image: UploadImageUser.image });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const LogoutProfile = async (req, res, next) => {
  try {
    console.log("logout");

    res.cookie("token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV,
      sameSite: "Strict",
      expires: new Date(0),
      path: "/",
    });

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const SearchTerm = async (req, res, next) => {
  try {
    const { userid } = req.user;
    const { SearchTerm } = req.body;

    if (!userid) {
      res.status(400).json("User has not been found in the record");
    }

    const SanitizedsearchTerm = SearchTerm.replace(/[.*++(){}[\]\\]/g, "\\$&");

    const regex = new RegExp(SanitizedsearchTerm, "i");

    const contacts = await User.find({
      $and: [
        {
          _id: { $ne: req.userid },
        },
        {
          $or: [
            {
              firstName: regex,
            },
            { lastName: regex },
            { email: regex },
          ],
        },
      ],
    });

    res.status(200).json({contacts});
  } catch (error) {
    res.status(400).json(error);
  }
};
