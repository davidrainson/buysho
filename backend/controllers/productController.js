import ProductModel from "../models/productModel.js";
import Product from "../models/productModel.js";
import { v2 as cloudinary } from "cloudinary";
import ErrorHandler from "../helper/ErrorHandler.js";
// import ApiFeatures from "../helper/ApiFeatures.js";

// ✅ Add Product
export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      subCategory,
      price,
      sizes,
      bestseller,
      stock,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
          folder: "products",
          format: "webp", // 🔥 convert to .webp
          transformation: [
            { quality: "auto" }, // automatic quality optimization
            { fetch_format: "auto" }, // let Cloudinary decide best format (usually webp/avif)
          ],
        });
        return result.secure_url;
      })
    );

    const product = new Product({
      name,
      description,
      price: Number(price),
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true" ? true : false,
      stock: Number(stock),
      image: imagesUrl,
      category,
      subCategory,
      date: Date.now(),
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully!",
      product,
    });
  } catch (error) {
    console.error("Add Product Error:", error);
    res.status(500).json({ success: false, message: "Failed to add product" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    // Check product exists
    const product = await ProductModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Get text fields
    let { name, description, price, category, subCategory, sizes, bestseller } =
      req.body;

    // Convert sizes string → array
    if (sizes) {
      try {
        sizes = JSON.parse(sizes);
      } catch (err) {
        return res.status(400).json({
          success: false,
          message: "Invalid sizes format, must be JSON",
        });
      }
    }

    // Convert bestseller
    if (bestseller !== undefined) {
      bestseller = bestseller === "true" ? true : false;
    }

    // Collect incoming images
    const image1 = req.files?.image1?.[0];
    const image2 = req.files?.image2?.[0];
    const image3 = req.files?.image3?.[0];
    const image4 = req.files?.image4?.[0];

    const newImages = [image1, image2, image3, image4].filter(Boolean);

    let newImageUrls = [];

    // Upload new images if any
    if (newImages.length > 0) {
      newImageUrls = await Promise.all(
        newImages.map(async (img) => {
          const upload = await cloudinary.uploader.upload(img.path, {
            resource_type: "image",
          });
          return upload.secure_url;
        })
      );
    }

    // Merge old + new images
    const finalImages = [...(product.image || []), ...newImageUrls];

    // Build updated data
    const updatedData = {
      name: name || product.name,
      description: description || product.description,
      price: price ? Number(price) : product.price,
      category: category || product.category,
      subCategory: subCategory || product.subCategory,
      sizes: sizes || product.sizes,
      bestseller: bestseller !== undefined ? bestseller : product.bestseller,
      image: finalImages,
      updatedAt: Date.now(),
    };

    // Update in DB
    await ProductModel.findByIdAndUpdate(productId, updatedData, { new: true });

    res.json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

//function for remove product

export const removeProduct = async (req, res) => {
  try {
    const product = await ProductModel.findById(req.body.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    await ProductModel.findByIdAndDelete(req.body.id);
    res.status(200).json({ success: true, message: "Product Removed" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📦 Get All Products
// export const getProducts = async (req, res) => {
//   try {
//     const keyword = req.query.keyword || "";

//     let query = {};

//     if (keyword) {
//       query = {
//         name: {
//           $regex: keyword,
//           $options: "i", // case insensitive
//         },
//       };
//     }

//     const products = await Product.find(query);

//     res.json({
//       success: true,
//       products,
//     });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

export const getProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const normalizedKeyword = keyword.replace(/[\s\-_]/g, "").toLowerCase();

    // get all products first
    const products = await Product.find({});

    // filter manually
    const filteredProducts = products.filter((p) => {
      const normalizedName = p.name.replace(/[\s\-_]/g, "").toLowerCase();
      return normalizedName.includes(normalizedKeyword);
    });

    res.json({
      success: true,
      products: filteredProducts,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getSingleProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await ProductModel.findById(id);

    if (!product) {
      return next(new ErrorHandler("Product Not Found", 404));
    }

    res.status(200).json({ success: true, product: product });
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json({ success: false, message: "Error fetching products" });
  }
};
