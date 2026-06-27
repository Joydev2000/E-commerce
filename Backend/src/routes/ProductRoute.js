import { Router } from "express";
import { addProduct , updateProduct } from "../controller/prouductControler.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middlewares.js";

const router = Router();

/**
 * POST /api/v1/products
 * 
 * MIDDLEWARES:
 * 1. verifyJWT: Asserts that a valid authentication token exists.
 * 2. upload.fields: Parses multipart/form-data files with key "images".
 * 3. addProduct: Main controller logic.
 */
router.route("/addproduct").post(
  verifyJWT,
  upload.fields([{ name: "productImages", maxCount: 1 }]),
  addProduct
);

router.route("/update/:id").patch(
  verifyJWT,
  upload.fields([{ name: "productImages", maxCount: 1 }]),
  updateProduct
);


export default router;
