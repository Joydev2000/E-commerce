import Router from "express";
import {
  signupUser,
  loginUser,
  logoutUser,
} from "../controller/authControler.js";
// 💡 NEW IMPORT: Get the verifyJWT security guard middleware
import { verifyJWT } from "../middlewares/auth.middlewares.js";

const router = Router();

/**
 * PUBLIC ROUTES — No token needed
 * Anyone can hit these endpoints
 */

router.route("/signup").post(signupUser); // POST /api/v1/auth/signup
router.route("/signin").post(loginUser); // POST /api/v1/auth/signin

/**
 * PROTECTED ROUTES — Token required
 * 
 * MIDDLEWARE CHAINING (composition):
 * When a request hits POST /logout, Express runs them in order:
 * 1. `verifyJWT` runs first.
 *    - It checks if a valid token is provided.
 *    - If valid, it attaches `req.user` and calls `next()`.
 *    - If invalid, it throws `ApiError(401)` and stops the execution chain.
 * 2. `logoutUser` runs second.
 *    - It runs only if `verifyJWT` called `next()`.
 *    - It clears the cookies and returns a 200 success response.
 */

router.route("/logout").post(verifyJWT, logoutUser); // POST /api/v1/auth/logout


export default router;
