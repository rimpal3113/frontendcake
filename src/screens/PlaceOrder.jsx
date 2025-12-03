import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Contex } from '../index';
import { IndianRupee } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
    const { user } = useContext(Contex);
    const [cartItems, setCartItems] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        pincode: '',
        paymentMethod: 'Online'
    });

    useEffect(() => {
        fetchCartItems();
    }, [user]);

    const fetchCartItems = async () => {
        try {
            if (!user?._id) return;
            const response = await axios.get(`http://localhost:4000/api/v1/cart/${user._id}`);
            if (response.data.success) {
                setCartItems(response.data.cartItems);
                const total = response.data.cartItems.reduce((sum, item) => sum + item.price, 0);
                setTotalAmount(total);
            }
        } catch (error) {
            toast.error('Failed to load cart items');
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateEmail = (email) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);

    const handlePlaceOrder = async () => {
        if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
            toast.error('All fields are required');
            return;
        }

        if (Number(formData.pincode) < 388001 || Number(formData.pincode) > 388640) {
            toast.error('Invalid pincode. Currently, we deliver only in Anand district.');
            return;
        }

        if (!validateEmail(formData.email)) {
            toast.error('Invalid email format');
            return;
        }

        if (!validatePhone(formData.phone)) {
            toast.error('Invalid phone number. Must be 10 digits.');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:4000/api/v1/orders/placeOrder', {
                userId: user._id,
                ...formData
            });
            if (response.data.success) {
                const { order, payment } = response.data;
                if (formData.paymentMethod === 'Online') {
                    handlePayment(order._id, payment);
                } else {
                    toast.success('Order placed successfully. Pay on delivery.');
                    navigate('/Allcakes');
                }
            }
        } catch (error) {
            toast.error('Order placement failed');
        } finally {
            setLoading(false);
        }
    };

    const handlePayment = (orderId, payment) => {
        const options = {
            key: 'rzp_test_MJOMdjeDpFmRir',
            amount: payment.amount,
            currency: 'INR',
            name: 'Cake Shop',
            description: 'Order Payment',
            order_id: payment.id,
            handler: async function (response) {
                try {
                    await axios.post('http://localhost:4000/api/v1/orders/paymentSuccess', {
                        orderId,
                        paymentId: response.razorpay_payment_id
                    });
                    toast.success('Payment Successful');
                    navigate('/Allcakes');
                } catch (error) {
                    toast.error('Payment verification failed');
                }
            },
            prefill: {
                name: formData.name,
                email: formData.email,
                contact: formData.phone,
            },
            theme: {
                color: '#6F4E37'
            }
        };
        const razorpay = new window.Razorpay(options);
        razorpay.open();
    };

    return (
        <div className="min-h-screen p-6 mt-28">
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-[#6F4E37] mb-6">Place Your Order</h1>

                <div className="grid grid-cols-1 gap-4">
                    <input type="text" name="name" placeholder="Name" className="border p-2 rounded" value={formData.name} onChange={handleInputChange} />
                    <input type="email" name="email" placeholder="Email" className="border p-2 rounded" value={formData.email} onChange={handleInputChange} />
                    <input type="text" name="phone" placeholder="Phone Number" className="border p-2 rounded" value={formData.phone} onChange={handleInputChange} />
                    <input type="text" name="address" placeholder="Address" className="border p-2 rounded" value={formData.address} onChange={handleInputChange} />
                    <input type="text" name="city" placeholder="City" className="border p-2 rounded" value={formData.city} onChange={handleInputChange} />
                    <input type="number" name="pincode" placeholder="Pincode" className="border p-2 rounded" value={formData.pincode} onChange={handleInputChange} />

                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-1">
                            <input type="radio" name="paymentMethod" value="Online" checked={formData.paymentMethod === 'Online'} onChange={handleInputChange} />
                            <span>Online Payment</span>
                        </label>
                        <label className="flex items-center gap-1">
                            <input type="radio" name="paymentMethod" value="COD" checked={formData.paymentMethod === 'COD'} onChange={handleInputChange} />
                            <span>Cash on Delivery</span>
                        </label>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="mt-6">
                    <h2 className="text-xl font-semibold">Order Summary</h2>
                    {cartItems.length > 0 ? (
                        <div className="mt-4 space-y-4">
                            {cartItems.map((item) => (
                                <div key={item._id} className="flex items-center gap-4 border-b pb-4 flex-wrap">
                                    <div className="flex gap-4">
                                        <img
                                            src={`http://localhost:4000/${item.cakeId.image?.replace(/\\/g, "/")}`}
                                            alt={item.cakeId.cakeName}
                                            className="w-20 h-20 rounded-md object-cover"
                                        />

                                        {item.cakeId.category === 'Customized cake' && item.customImage && (
                                            <div className="text-center">
                                                <img
                                                    src={`http://localhost:4000${item.customImage.replace(/\\/g, '/')}`}
                                                    alt="Custom Cake"
                                                    className="w-20 h-20 rounded-md object-cover"
                                                />
                                                <p className="text-xs mt-1 text-gray-600 font-medium">Cake on Image</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-grow">
                                        <h3 className="text-lg font-semibold text-[#6F4E37]">
                                            {item.cakeId.cakeName} ({item.weight})
                                        </h3>
                                        {item.cakeId.category !== 'Sweetcup cake' && item.cakeId.category !== 'Pastry cake' && item.customText && (
                                            <p className="text-gray-600 text-sm">Message: {item.customText}</p>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-gray-700">Qty: {item.quantity}</p>
                                        <div className="flex items-center text-[#6F4E37] font-semibold">
                                            <IndianRupee size={18} />
                                            <span>{item.price}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-600 mt-2">No items in cart</p>
                    )}
                </div>

                {/* Total Amount */}
                <div className="mt-4">
                    <h2 className="text-xl font-semibold">Total Amount:</h2>
                    <div className="flex items-center text-xl font-bold text-[#6F4E37]">
                        <IndianRupee size={20} />
                        <span>{totalAmount.toFixed(2)}</span>
                    </div>
                </div>

                <button
                    onClick={handlePlaceOrder}
                    className="w-full mt-4 bg-[#6F4E37] text-white py-3 rounded-lg hover:bg-[#54382B] transition-colors"
                    disabled={loading}
                >
                    {loading ? 'Processing...' : 'Proceed to Payment'}
                </button>
            </div>
        </div>
    );
};

export default PlaceOrder;
