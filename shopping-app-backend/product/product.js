class Product{

    constructor(){
        this.products = []
    }

    //add,get,delete,update

    add = (req, res) => {
        this.products.push({
            id : "Product - " + new Date().getTime(),
            ...req.body
        })
         res.send({
            message : "Product is successfully added"
         })
    }

    read = (req, res) => {
        res.send(this.products)
    }

    remove = (req, res) => {
        this.products = this.products.filter(product => product.id != req.params.id)
        res.send({
            message : "Product is successfully deleted"
        })
    }

    update = (req, res) => {
        const updatedProducts = this.products.findIndex(product => product.id === req.params.id)

        this.products[updatedProducts] = {
            id : req.params.id,
            ...req.body
        } 

        res.send({
            message : "Product is successfully updated"
        })
    }


}

module.exports = Product