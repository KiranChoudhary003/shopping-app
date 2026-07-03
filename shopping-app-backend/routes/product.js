const express = require("express")
const Product = require("../product/product")
const constants = require("../constants")

const router = express.Router()
const product = new Product()

router.post(constants.Product.add, product.add)
router.get(constants.Product.read, product.read)
router.delete(constants.Product.remove, product.remove),
router.put(constants.Product.update, product.update),

module.exports = router