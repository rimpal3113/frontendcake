import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import { IndianRupee } from "lucide-react";
import { toast } from "react-toastify";
import { Contex } from '../index';

const WEIGHT_PRICING = {
    "500g": 0.5,
    "1kg": 1,
    "2kg": 2
};

const Cake = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [cakeDetails, setCakeDetails] = useState(null);
    const [selectedWeight, setSelectedWeight] = useState("1kg");
    const [customText, setCustomText] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useContext(Contex);

    useEffect(() => {
        const fetchCakeDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/api/v1/cakes/${id}`);
                setCakeDetails(response.data);
            } catch (error) {
                console.error("Error fetching cake details:", error);
                toast.error("Failed to load cake details");
            }
        };
        fetchCakeDetails();
    }, [id]);

    const isSimpleCake = ['Sweetcup cake', 'Pastry cake'].includes(cakeDetails?.category);

    const getPrice = () => {
        if (!cakeDetails?.price) return "N/A";
        const multiplier = isSimpleCake ? 1 : WEIGHT_PRICING[selectedWeight];
        return (cakeDetails.price * multiplier).toFixed(2);
    };

    const handleAddToCart = async (redirectToCart = false) => {
        if (!user || !user._id) {
            toast.error('Please login to add items to cart');
            return;
        }

        setLoading(true);
        try {
            const cartData = {
                userId: user._id,
                cakeId: id,
                quantity: 1,
                weight: isSimpleCake ? "default" : selectedWeight,
                customText: isSimpleCake ? "" : customText.trim()
            };

            const response = await axios.post('http://localhost:4000/api/v1/cart/addtocart', cartData, {
                headers: { 'Content-Type': 'application/json' }
            });

            if (response.data.success) {
                toast.success('Added to cart successfully!');
                setCustomText('');
                window.dispatchEvent(new CustomEvent('cartUpdated'));
                if (redirectToCart) navigate('/Cart');
            } else {
                throw new Error(response.data.message || 'Failed to add to cart');
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
            toast.error(error.response?.data?.message || 'Failed to add item to cart');
        } finally {
            setLoading(false);
        }
    };

    if (!cakeDetails) {
        return <p className="text-center mt-20 text-gray-500">Loading cake details...</p>;
    }

    return (
        <div className="min-h-screen flex justify-center items-center px-6 py-12 mt-28">
            <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-xl overflow-hidden w-full max-w-5xl p-6">
                <div className="md:w-1/2 flex justify-center items-center p-6">
                    <img
                        src={`http://localhost:4000/${cakeDetails.image?.replace(/\\/g, "/")}`}
                        alt={cakeDetails.cakeName || "Cake Image"}
                        className="w-full max-w-xs h-80 object-cover rounded-lg shadow-lg"
                    />
                </div>

                <div className="md:w-1/2 flex flex-col gap-4 text-gray-800 p-6">
                    <h2 className="text-4xl font-bold text-[#6F4E37]">{cakeDetails.cakeName || "Unknown Cake"}</h2>
                    <div className="flex items-center gap-2 text-yellow-500 text-lg">
                        <FaStar />
                        <span className="font-semibold">{cakeDetails.rating || 0} / 5</span>
                    </div>
                    <div className="text-2xl text-[#6F4E37] font-bold bg-[#FAEBD7] px-6 py-3 rounded-lg inline-flex shadow-md items-center gap-1">
                        Price: <IndianRupee size={22} className="text-[#6F4E37]" /> {getPrice()}
                    </div>

                    {/* Only show for non-simple cakes */}
                    {!isSimpleCake && (
                        <>
                            <div>
                                <h4 className="text-lg font-semibold">Custom Text for Cake</h4>
                                <input
                                    type="text"
                                    value={customText}
                                    onChange={(e) => setCustomText(e.target.value)}
                                    placeholder="Enter text to be written on cake"
                                    className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
                                    maxLength={50}
                                />
                            </div>

                            <div>
                                <h4 className="text-lg font-semibold">Choose Weight:</h4>
                                <div className="flex gap-4 mt-2">
                                    {Object.keys(WEIGHT_PRICING).map((weight) => (
                                        <button
                                            key={weight}
                                            onClick={() => setSelectedWeight(weight)}
                                            className={`px-4 py-2 rounded-lg shadow-md 
                                            ${selectedWeight === weight ? "bg-[#6F4E37] text-white" : "bg-[#FAEBD7] text-[#6F4E37] hover:bg-[#f0dac0]"}`}
                                        >
                                            {weight}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    <div className="flex gap-4 mt-4">
                        <button
                            onClick={() => handleAddToCart()}
                            disabled={loading}
                            className="bg-[#6F4E37] text-white px-6 py-3 rounded-lg shadow-md hover:bg-[#54382B] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Adding...' : 'Add to Cart'}
                        </button>
                        <button
                            onClick={() => handleAddToCart(true)}
                            disabled={loading}
                            className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cake;
