const orderRepository = require("../repositories/ordersRepository")
const productsRepository = require("../repositories/productsRepository")

const getAllData = async () => {
    const {data : products} = await productsRepository.getProds()
    //products.slice(0,2)
    const {orders} = await orderRepository.getOrders()

    const finalData = products.map(prod => {
        const order = orders.find(order => order.productId === prod.id)
        if (order) {
            const finalProduct = { ...prod, orders: { amount: order.amount, orderData: order.orderData } }
            return finalProduct
        } 
        return {...prod, orders: {}}
    })
    return finalData
}

module.exports = {getAllData}
