const productsRepo = require("../repositories/productsRepository.js")

const getAllProducts = async () => {
    const {data :dataFromURL} = await productsRepo.getProducts()
    const allProducts = dataFromURL.map((p)=>{
        return {id: p.id, title: p.title}
    })
    return allProducts
}

module.exports = {getAllProducts}