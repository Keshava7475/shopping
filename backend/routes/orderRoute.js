import e from 'express'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

import { placeOrder, placeOrderRazor, placeOrderStripe, allOrders, userOrders, updateStatus } from '../controllers/orderController.js'

const orderRouter = e.Router()

//Admin Features
orderRouter.post('/list',adminAuth, allOrders)
orderRouter.post('/update',adminAuth, updateStatus)

//Payment Features
orderRouter.post('/place',authUser, placeOrder)
orderRouter.post('/stripe',authUser, placeOrderStripe)
orderRouter.post('/razorpay',authUser , placeOrderRazor)

//User Features
orderRouter.post('/userorders', authUser, userOrders)

export default orderRouter