import mongoose, { Document, Model, Schema, Types } from 'mongoose';

export interface IOrderItem {
  product: Types.ObjectId;
  title: string;
  qty: number;
  price: number;
  image: string;
}

export interface IShippingDetails {
  address: string;
  city: string;
  phone: string;
}

export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type DeliveryStatus = 'processing' | 'shipped' | 'delivered';

export interface IOrder extends Document {
  user: Types.ObjectId;
  items: IOrderItem[];
  shippingDetails: IShippingDetails;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  totalAmount: number;
  totalPrice: number;
  isPaid: boolean;
  paidAt?: Date;
  isDelivered: boolean;
  deliveredAt?: Date;
  deliveryStatus: DeliveryStatus;
  createdAt: Date;
  updatedAt: Date;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    title: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
  },
  { _id: false }
);

const shippingDetailsSchema = new Schema<IShippingDetails>(
  {
    address: { type: String, required: true },
    city: { type: String, required: true },
    phone: { type: String, required: true },
  },
  { _id: false }
);

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], required: true },
    shippingDetails: { type: shippingDetailsSchema, required: true },
    paymentMethod: { type: String, required: true },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'] as PaymentStatus[],
      default: 'pending',
    },
    totalAmount: { type: Number, required: true, min: 0 },
    totalPrice: { type: Number, required: true, min: 0 },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
    isDelivered: { type: Boolean, default: false },
    deliveredAt: { type: Date },
    deliveryStatus: {
      type: String,
      enum: ['processing', 'shipped', 'delivered'] as DeliveryStatus[],
      default: 'processing',
    },
  },
  { timestamps: true }
);

const Order: Model<IOrder> =
  (mongoose.models.Order as Model<IOrder>) || mongoose.model<IOrder>('Order', orderSchema);

export default Order;
