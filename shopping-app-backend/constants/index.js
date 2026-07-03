const Product = require("../product/product")

const constants = {
    Product : {
        add : "/api/product/add",
        read : "/api/product/read",
        remove : "/api/product/remove/:id",
        update : "/api/product/update/:id"
    }
}

module.exports = constants