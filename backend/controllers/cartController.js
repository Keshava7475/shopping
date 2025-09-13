import userModel from "../models/userModel.js"

// Add Product to Cart 
const addToCart = async (req, res) => {
    try {
        const {userId, itemId, size} = req.body
        const userData = await userModel.findById(userId)
        let cartData = userData.cartData

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1
            } else {
                cartData[itemId][size] = 1
            }

        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        await userModel.findByIdAndUpdate(userId, {cartData})

        res.json({succes: true, message: "Added to Cart"})

    } catch (error) {
        console.log(error);
        res.json({succes:false, message: error.message})
    }
}


// Update User Cart

const updateCart = async (req, res) => {
    try {
        const {userId, itemId, size, quantity} = req.body
        const userData = await userModel.findById(userId)
        let cartData = userData.cartData

        cartData[itemId][size] = quantity

        await userModel.findByIdAndUpdate(userId, {cartData})

        res.json({succes: true, message: "Cart Updated"})

    } catch (error) {
        console.log(error);
        res.json({succes:false, message: error.message})
    }
}


// Get User Cart

const getUserCart = async (req, res) => {
    try {
        const {userId} = req.body 
        const userData = await userModel.findById(userId)
        let cartData = userData.cartData

        res.json({success:true, cartData})


    } catch (error) {
        console.log(error);
        res.json({succes:false, message: error.message})
    }
}


export {addToCart, updateCart, getUserCart}