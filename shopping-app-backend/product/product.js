// class Product{

//     constructor(){
//         this.products = []
//     }

//     //add,get,delete,update

//     add = (req, res) => {
//         this.products.push({
//             id : "Product - " + new Date().getTime(),
//             ...req.body
//         })
//          res.send({
//             message : "Product is successfully added"
//          })
//     }

//     read = (req, res) => {
//         res.send(this.products)
//     }

//     remove = (req, res) => {
//         this.products = this.products.filter(product => product.id != req.params.id)
//         res.send({
//             message : "Product is successfully deleted"
//         })
//     }

//     update = (req, res) => {
//         const updatedProducts = this.products.findIndex(product => product.id === req.params.id)

//         this.products[updatedProducts] = {
//             id : req.params.id,
//             ...req.body
//         } 

//         res.send({
//             message : "Product is successfully updated"
//         })
//     }


// }

// module.exports = Product


const ProductModel = require("../models/product");

class Product {

    add = async (req, res) => {
        try {
            const product = await ProductModel.create(req.body);

            res.send({
                bSuccess: true,
                message: "Product added successfully",
                data: product
            });
        } catch (err) {
            res.status(500).send({
                bSuccess: false,
                message: err.message
            });
        }
    };

    read = async (req, res) => {
        try {
            const products = await ProductModel.find();

            res.send(products);
        } catch (err) {
            res.status(500).send(err);
        }
    };

    find = async (req, res) => {
        try {
            const product = await ProductModel.findById(req.params.id);

            if (!product) {
                return res.status(404).send({
                    bSuccess: false,
                    message: "Product not found"
                });
            }

            res.send(product);
        } catch (err) {
            res.status(500).send(err);
        }
    };

    remove = async (req, res) => {
        try {
            await ProductModel.findByIdAndDelete(req.params.id);

            res.send({
                bSuccess: true,
                message: "Product removed successfully"
            });
        } catch (err) {
            res.status(500).send(err);
        }
    };

    update = async (req, res) => {
        try {
            const product = await ProductModel.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            if (!product) {
                return res.status(404).send({
                    bSuccess: false,
                    message: "Product not found"
                });
            }

            res.send({
                bSuccess: true,
                message: "Product updated successfully",
                data: product
            });
        } catch (err) {
            res.status(500).send(err);
        }
    };
}

module.exports = Product;