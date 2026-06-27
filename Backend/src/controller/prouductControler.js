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




//  Update Product


const updateProduct = asyncHandler(async(req,res)=>{
    
    const {id}= req.params;
    
    if(!id){
        throw new ApiError(400,"Product ID is required");
    }

    const {name,description,price,discountedPrice} = req.body;
    
    // Check if product with same name exists  other than same id

    const existingProduct = await Product.findOne({
        name,
        _id: { $ne: id },
    });
    if (existingProduct) {
        throw new ApiError(409, "Product with the same name already exists");
    }

    // Product exists now find that product
    const product = await Product.findById(id);

    if(!product){
        throw new ApiError(404,"Product not found");
    }

    // Update the product
    const updatedProduct = await Product.findByIdAndUpdate(
        id,
        req.body,
        { new: true }
    );

    return res.status(200).json(
        new ApiResponse(200, updatedProduct, "Product updated successfully")
    );

})

export { addProduct , updateProduct }; 