"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, Loader2, CreditCard, MapPin, Package } from "lucide-react";
import toast from "react-hot-toast";

const steps = ["Shipping", "Payment", "Review"];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { cartItems, clearCart } = useCartStore();
  const { userInfo } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    address: "",
    city: "",
    phone: "",
  });

  useEffect(() => {
    setMounted(true);
    if (!userInfo) router.push("/login?redirect=/checkout");
  }, [userInfo, router]);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice >= 2000 ? 0 : 199;
  const totalPrice = itemsPrice + shippingPrice;
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleNext = () => setCurrentStep((p) => Math.min(p + 1, 2));
  const handleBack = () => setCurrentStep((p) => Math.max(p - 1, 0));

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo?.token}`,
        },
        body: JSON.stringify({
          items: cartItems.map((i) => ({
            product: i._id,
            title: i.name,
            qty: i.qty,
            price: i.price,
            image: i.image,
          })),
          shippingDetails: shippingAddress,
          paymentMethod: "Stripe",
          totalAmount: totalPrice,
        }),
      });
      if (!res.ok) throw new Error("Failed to save order");

      const stripeRes = await fetch("/api/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartItems }),
      });
      const stripeData = await stripeRes.json();
      if (!stripeRes.ok) throw new Error(stripeData.message || "Failed to initiate payment");

      clearCart();
      window.location.href = stripeData.url;
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Order failed");
      setIsLoading(false);
    }
  };

  if (!mounted || !userInfo) return null;

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all";

  return (
    <div className="min-h-[85vh] bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-2">
          <Package className="w-6 h-6 text-orange-500" /> Checkout
        </h1>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((step, idx) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${idx <= currentStep ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"}`}>
                {idx < currentStep ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span className="w-4 h-4 flex items-center justify-center text-xs font-black">{idx + 1}</span>
                )}
                {step}
              </div>
              {idx < steps.length - 1 && (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Steps Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">

              {/* Step 0: Shipping */}
              {currentStep === 0 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="flex items-center gap-2 mb-6">
                    <MapPin className="w-5 h-5 text-orange-500" />
                    <h2 className="text-xl font-black text-gray-900">Shipping Information</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Street Address</label>
                      <input
                        type="text"
                        placeholder="House #, Street, Area"
                        value={shippingAddress.address}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">City</label>
                      <input
                        type="text"
                        placeholder="e.g. Karachi, Lahore"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+92 3XX XXXXXXX"
                        value={shippingAddress.phone}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNext}
                      disabled={!shippingAddress.address || !shippingAddress.city || !shippingAddress.phone}
                      className="mt-4 w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue to Payment →
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 1: Payment */}
              {currentStep === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="flex items-center gap-2 mb-6">
                    <CreditCard className="w-5 h-5 text-orange-500" />
                    <h2 className="text-xl font-black text-gray-900">Payment Method</h2>
                  </div>

                  <div className="space-y-3">
                    {["Stripe (Card)", "JazzCash", "EasyPaisa", "Cash on Delivery"].map((method, i) => (
                      <label key={method} className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${i === 0 ? "border-orange-500 bg-orange-50" : "border-gray-200 hover:border-orange-300"}`}>
                        <input type="radio" name="payment" defaultChecked={i === 0} className="accent-orange-500" />
                        <CreditCard className={`w-5 h-5 ${i === 0 ? "text-orange-500" : "text-gray-400"}`} />
                        <span className={`font-semibold ${i === 0 ? "text-orange-600" : "text-gray-700"}`}>{method}</span>
                      </label>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button onClick={handleBack} className="w-1/3 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-all">
                      Back
                    </button>
                    <button onClick={handleNext} className="w-2/3 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/25">
                      Review Order →
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Review */}
              {currentStep === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-xl font-black text-gray-900 mb-6">Review Your Order</h2>

                  <div className="space-y-3 border-b border-gray-100 pb-5 mb-5">
                    {cartItems.map((item) => (
                      <div key={item._id} className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                        </div>
                        <span className="font-bold text-orange-500 text-sm shrink-0">
                          Rs. {(item.price * item.qty).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="text-sm space-y-1.5 text-gray-600">
                    <div className="flex justify-between"><span>Shipping to</span><span className="font-medium text-gray-900">{shippingAddress.city}</span></div>
                    <div className="flex justify-between"><span>Shipping fee</span><span className={shippingPrice === 0 ? "text-green-600 font-semibold" : "font-medium text-gray-900"}>{shippingPrice === 0 ? "FREE" : `Rs. ${shippingPrice}`}</span></div>
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button onClick={handleBack} disabled={isLoading} className="w-1/3 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-all disabled:opacity-50">
                      Back
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handlePlaceOrder}
                      disabled={isLoading}
                      className="w-2/3 flex items-center justify-center gap-2 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/25 disabled:opacity-50"
                    >
                      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Place Order & Pay"}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sticky top-28">
              <h3 className="font-black text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between"><span>{totalItems} items</span><span className="font-semibold text-gray-900">Rs. {itemsPrice.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className={shippingPrice === 0 ? "text-green-600 font-semibold" : "font-semibold text-gray-900"}>{shippingPrice === 0 ? "FREE" : `Rs. ${shippingPrice}`}</span></div>
              </div>
              <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-xl font-black text-orange-500">Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="mt-5 bg-orange-50 border border-orange-100 rounded-xl p-3 text-xs text-orange-700 font-medium text-center">
                🔒 Secure & encrypted checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
