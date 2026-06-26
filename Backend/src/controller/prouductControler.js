import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { Product } from "../models/productModel.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

/**
 * Creates a new product.
 * Expects multipart/form-data with fields: name, description, price, discountedPrice.
 * Expects files uploaded under the key "images".
 */
const addProduct = asyncHandler(async (req, res) => {
    const { name, description, price, discountedPrice } = req.body;

    // Validate textual fields
    if (!name || !description || !price || !discountedPrice) {
        throw new ApiError(400, "All textual fields (name, description, price, discountedPrice) are required");
    }

    // Check if product with the same name already exists
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
        throw new ApiError(409, "Product with the same name already exists");
    }


    // Safely access the uploaded file path
    const productimageLocalPath = req.files?.productImages?.[0]?.path;

    if (!productimageLocalPath) {
        throw new ApiError(400, "Product image file is required. Please upload an image using key 'productImages'.");
    }

    const productimage = await uploadOnCloudinary(productimageLocalPath);
    if (!productimage) {
        throw new ApiError(500, "Failed to upload image to Cloudinary. Please try again.");
    }




    // Generate slug from product name (required by Schema)
    const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    // Create the product in database
    const product = await Product.create({
        name,
        slug,
        description,
        price,
        discountedPrice,
        productImages: productimage?.url || "",
    });

    return res
        .status(201)
        .json(new ApiResponse(201, product, "Product created successfully"));
});

export { addProduct }; 