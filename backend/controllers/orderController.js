import orderModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"


// Placing order through COD 
const placeOrder = async (req, res) => {
    try {
        const {items, userId, amount, address} = req.body
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: 'COD',
            payment: false,
            date: Date.now(),
        }
        
        const newOrder = new orderModel(orderData)
        await newOrder.save()
        await userModel.findByIdAndUpdate(userId, {cartData:{}})

        res.json({success: true, message:"Order Placed"})

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
        
        
    }
}

// Placing order through Stripe
const placeOrderStripe = async (req, res) => {}

// Placing order through Razor Pay
const placeOrderRazor = async (req, res) => {}

// All Orders for Admin Panel
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({success:true, orders})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

//Orders status for Frontend
const userOrders = async (req, res) => {
    try {
        const {userId} = req.body
        const orders = await orderModel.find({userId})
        res.json({success: true, orders})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

//Update Status for Admin
const updateStatus = async (req, res) => {
    try {
        const {orderId, status} = req.body
        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success:true, message:"Status Updated"})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}


export {placeOrder, placeOrderRazor, placeOrderStripe, allOrders, userOrders, updateStatus}