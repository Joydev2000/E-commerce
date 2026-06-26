import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import jwt from "jsonwebtoken";

// Singup User

const signupUser = asyncHandler(async (req, res) => {
  // 💡 BEST PRACTICE: Trim string inputs to prevent accidental whitespace validation issues.
  const name = req.body?.name?.trim();
  const username = req.body?.username?.trim();
  const email = req.body?.email?.trim();
  const password = req.body?.password;

  // if (!name || !username || !email || !password) {
  // 	throw new ApiError(401, "All fileds Required")
  // }

  const userExists = await User.findOne({
    $or: [
      {
        username,
      },
      {
        email,
      },
    ],
  });

  if (userExists) {
    // 💡 BEST PRACTICE: Tell user which fields conflict (username or email)
    const isEmailConflict = userExists.email === email;
    throw new ApiError(
      409, // 409 Conflict is the correct HTTP status for duplicate resources
      isEmailConflict ? "Email is already registered" : "Username is already taken"
    );
  }

  const Hashpassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    username,
    email,
    password: Hashpassword,
  });

  const createdUser = await User.findById(user.id).select("-password");

  return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "User created successfully"));
});

// Login User

const loginUser = asyncHandler(async (req, res) => {
  const username = req.body?.username?.trim();
  const password = req.body?.password;

  // 💡 BEST PRACTICE: Return 400 Bad Request for validation errors
  if (!username || !password) {
    throw new ApiError(400, "Username and password are required");
  }

  const user = await User.findOne({ username });

  if (!user) {
    throw new ApiError(401, "Invalid username or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid username or password");
  }

  // Remove the password field from the user object before sending it
  const loggedInUser = user.toObject();
  delete loggedInUser.password;

  const accessToken = jwt.sign(
    {
      id: user._id,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );

  const refreshToken = jwt.sign(
    {
      id: user._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    }
  );

  // 2. Define cookie options for security
  const cookieOptions = {
    httpOnly: true, // Prevents client-side JS from reading the cookie
    secure: process.env.NODE_ENV === "production", // Ensures cookies are only sent over HTTPS in production
    sameSite: "strict", // Protects against CSRF attacks
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        {
          user: loggedInUser,
          token: accessToken, // ✅ Frontend saves this as localStorage.setItem("token", ...)
          accessToken, // Keep this too for completeness
          refreshToken,
        },
        "User logged in successfully"
      )
    );
});

// Logout

const logoutUser = asyncHandler(async (req, res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  };

  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .clearCookie("refreshToken", cookieOptions)
    .json(new ApiResponse(200, {}, "user logged out successfully"));
});


export { signupUser, loginUser, logoutUser };
