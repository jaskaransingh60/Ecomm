import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    orderId :{
        type: String,
        required : [true, "Order ID is required"],
        unique: true,
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
    },
    products_details: {
        name : string,
        image :Array,
    },
    paymentId: {
        type: String,
        default: "",
    },
    payment_status: {
        type: String,
        default :""
    },
    delivery_address: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "address",
    },
    subTotalAmt: {
        type: Number,
        default: 0,
    },
    totalAmt:{
        type: Number,
        default: 0,
    },
    invoice_recept:{
        type: String,
        default: "",
    },
},
{
    timestamps: true,
})
const OrderModel = mongoose.model("order", orderSchema);

export default OrderModel;