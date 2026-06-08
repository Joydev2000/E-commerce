import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import User from "../models/userModel.js";

/**
 * JWT Authentication Middleware (verifyJWT)
 * 
 * WHAT IS MIDDLEWARE?
 * Middleware functions are functions that have access to the request object (req),
 * the response object (res), and the next middleware function in the application’s
 * request-response cycle. The next middleware function is commonly denoted by a variable named next.
 * 
 * WHAT DOES THIS MIDDLEWARE DO?
 * 1. Checks if the user sent a token. It looks in two places:
 *    - req.cookies.accessToken: Sent automatically by browsers if cookies are enabled.
 *    - req.header("Authorization"): Sent manually by clients (like mobile apps, or Axios interceptor)
 *      in the format: "Bearer <token>".
 * 
 * 2. Decodes the token using the secret key (`ACCESS_TOKEN_SECRET`).
 * 
 * 3. Looks up the user in the database (MongoDB) by the ID stored inside the token.
 * 
 * 4. Attaches the found user object (minus password) to the `req` object as `req.user`.
 *    This makes the logged-in user's details available to all subsequent handlers/middlewares in the chain!
 * 
 * 5. Calls `next()` to pass control to the actual controller function (like logoutUser).
 */
export const verifyJWT = asyncHandler(async (req, res, next) => {
  try {
    // Extract token from either cookie or Authorization header
    // The replace("Bearer ", "") removes the prefix so we get the pure JWT token string.
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

    // If no token is found in cookies or headers, the user is not authenticated
    if (!token) {
      throw new ApiError(401, "Unauthorized request - No session token provided");
    }

    // Verify token validity using jwt.verify and our secret key.
    // If token is expired or altered, it throws an error.
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // Fetch the user from the database.
    // select("-password") tells MongoDB NOT to retrieve the password field for security.
    const user = await User.findById(decodedToken?.id).select("-password");

    // If user is not found in the DB (e.g. account deleted but token is still active)
    if (!user) {
      throw new ApiError(401, "Invalid Access Token - User does not exist");
    }

    // Attach the user object to the request.
    // Any middleware/controller that runs after verifyJWT will be able to read req.user.
    req.user = user;

    // Call next() to proceed to the next handler/controller in the route
    next();
  } catch (error) {
    // If jwt.verify throws an error (malformed, expired, invalid secret), catch it
    // and throw a standard 401 Unauthorized API error.
    throw new ApiError(401, error?.message || "Invalid Access Token");
  }
});
