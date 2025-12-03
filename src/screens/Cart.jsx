import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Contex } from '../index';
import { IndianRupee } from "lucide-react";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';

const Cart = () => {
    const { user } = useContext(Contex);
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCartItems();
    }, [user]);

    const fetchCartItems = async () => {
        try {
            if (!user?._id) {
                setLoading(false);
                return;
            }

            const response = await axios.get(`http://localhost:4000/api/v1/cart/${user._id}`);
            if (response.data.success) {
                setCartItems(response.data.cartItems);
            }
        } catch (error) {
            console.error('Error fetching cart items:', error);
            toast.error('Failed to load cart items');
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveItem = async (itemId) => {
        try {
            setUpdating(true);
            const response = await axios.delete(`http://localhost:4000/api/v1/cart/${itemId}`);
            if (response.data.success) {
                toast.success('Item removed from cart');
                window.dispatchEvent(new CustomEvent('cartUpdated'));
                await fetchCartItems();
            }
        } catch (error) {
            console.error('Error removing item:', error);
            toast.error('Failed to remove item');
        } finally {
            setUpdating(false);
        }
    };

    const handleQuantityChange = async (itemId, newQuantity) => {
        if (newQuantity < 1) return;

        try {
            setUpdating(true);
            const response = await axios.patch(`http://localhost:4000/api/v1/cart/updateQuantity/${itemId}`, {
                quantity: newQuantity
            });

            if (response.data.success) {
                await fetchCartItems();
                toast.success('Quantity updated');
            }
        } catch (error) {
            console.error('Error updating quantity:', error);
            toast.error('Failed to update quantity');
        } finally {
            setUpdating(false);
        }
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
    };

    return (
        <div className="min-h-screen p-4 md:p-6 mt-28">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-[#6F4E37] mb-8">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center">
                        <p className="text-xl text-gray-600">Your cart is empty.</p>
                        <button onClick={() => navigate('/Allcakes')} className="mt-4 bg-[#6F4E37] text-white py-3 px-6 rounded-lg hover:bg-[#54382B] transition-colors">
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="space-y-4">
                            {cartItems.map((item) => {
                                const cake = item?.cakeId;
                                const isSimpleCategory = cake?.category === 'Sweetcup cake' || cake?.category === 'Pastry cake';

                                return (
                                    <div key={item._id} className="bg-white rounded-lg shadow-md p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 relative">
                                        <div className="w-32 h-32 flex-shrink-0">
                                            {cake?.image ? (
                                                <img
                                                    src={`http://localhost:4000/${cake.image.replace(/\\/g, "/")}`}
                                                    alt={cake?.cakeName || 'Cake Image'}
                                                    className="w-full h-full object-cover rounded-md"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-500 rounded-md">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        {/* Custom image for customized cakes */}
                                        {cake?.category === 'Customized cake' && item.customImage && (
                                            <div className="w-28 h-28 flex-shrink-0 relative">
                                                <img
                                                    src={`http://localhost:4000${item.customImage.replace(/\\/g, '/')}`}
                                                    alt="Custom Image on Cake"
                                                    className="w-full h-full object-cover rounded-md"
                                                />
                                                <div className="absolute bottom-0 left-0 w-full text-center bg-black bg-opacity-50 text-white text-sm py-1">
                                                    Cake on Image
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex-grow">
                                            <h3 className="text-xl font-semibold text-[#6F4E37]">
                                                {cake?.cakeName || 'Unknown Cake'} {!isSimpleCategory && `(${item.weight || 'N/A'})`}
                                            </h3>

                                            {!isSimpleCategory && item.customText && (
                                                <p className="text-gray-600 mt-2">Message: {item.customText}</p>
                                            )}

                                            <div className="flex items-center mt-2 text-[#6F4E37] font-semibold">
                                                <IndianRupee size={18} />
                                                <span>{item.price}</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:flex-row items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-700 font-medium">Quantity:</span>
                                                <button onClick={() => handleQuantityChange(item._id, item.quantity - 1)} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 transition-colors">-</button>
                                                <span className="w-8 text-center">{item.quantity}</span>
                                                <button onClick={() => handleQuantityChange(item._id, item.quantity + 1)} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 transition-colors">+</button>
                                            </div>
                                            <button onClick={() => handleRemoveItem(item._id)} className="text-red-500 hover:text-red-700 transition-colors p-2">
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                            <div className="flex justify-between items-center">
                                <span className="text-xl font-semibold">Total Amount:</span>
                                <div className="flex items-center text-xl font-bold text-[#6F4E37]">
                                    <IndianRupee size={20} />
                                    <span>{calculateTotal()}</span>
                                </div>
                            </div>
                            <button onClick={() => navigate('/PlaceOrder')} className="w-full mt-4 bg-[#6F4E37] text-white py-3 rounded-lg hover:bg-[#54382B] transition-colors">Proceed to Checkout</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Cart;
