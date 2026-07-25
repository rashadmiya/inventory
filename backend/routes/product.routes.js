const express = require("express");

const router = express.Router();

const {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct,
} = require("../controllers/product.contoller");

router.route("/")
    .post(createProduct)
    .get(getProducts);

router.route("/:id")
    .get(getProduct)
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;