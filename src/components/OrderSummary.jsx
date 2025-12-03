import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Contex } from '../index';
import { IndianRupee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OrderSummary = () => {
    const { user } = useContext(Contex);
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            if (!user?._id) return;
            const response = await axios.get(`http://localhost:4000/api/v1/orders/user/${user._id}`);
            if (response.data.success) {
                setOrders(response.data.orders);
            }
        } catch (error) {
            console.error('Failed to fetch orders', error);
        }
    };

    const downloadInvoice = async (orderId) => {
        try {
            const response = await axios.get(`http://localhost:4000/api/v1/orders/invoice/${orderId}`, {
                responseType: 'blob',
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Invoice_${orderId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Failed to download invoice', error);
        }
    };

    const progressStages = ['Order Processed', 'Order Shipped', 'Order En Route', 'Order Delivered'];

    const getStatusStep = (status) => {
        switch (status) {
            case 'Order Processed':
                return 0;
            case 'Order Shipped':
                return 1;
            case 'Order En Route':
                return 2;
            case 'Order Delivered':
                return 3;
            default:
                return 0;
        }
    };

    const getStageColor = (index) => {
        const colors = ['bg-amber-500', 'bg-blue-500', 'bg-purple-500', 'bg-green-500'];
        return colors[index];
    };

    return (
        <div className="min-h-screen p-6 mt-36">
            <h1 className="text-3xl font-bold text-[#6F4E37] mb-6">📦 My Orders</h1>
            {orders.length > 0 ? (
                <div className="space-y-4">
                    {orders.map((order) => {
                        const currentStep = getStatusStep(order.orderStatus);
                        return (
                            <div key={order._id} className="p-4 bg-[#fdf3e7] rounded-lg shadow-md">
                                {/* Cake Items */}
                                <div className="flex flex-wrap gap-6 mb-4">
                                    {order.items.map((item, index) => (
                                        <div key={index} className="flex items-center gap-4">
                                            <div className="flex flex-col items-center">
                                                <img
                                                    src={`http://localhost:4000/${item.image}`}
                                                    alt={item.name}
                                                    className="w-20 h-20 object-cover rounded-lg border"
                                                />
                                                <span className="text-xs text-[#6F4E37] mt-1 font-medium">Cake</span>
                                            </div>
                                            {item.customImage && (
                                                <div className="flex flex-col items-center">
                                                    <img
                                                        src={`http://localhost:4000${item.customImage.replace(/\\/g, '/')}`}
                                                        alt="Custom"
                                                        className="w-20 h-20 object-cover rounded-lg border"
                                                    />
                                                    <span className="text-xs text-[#6F4E37] mt-1 font-medium">Custom Image</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Cake Details */}
                                <div className="flex justify-between items-center flex-wrap gap-4">
                                    <div className="flex-1">
                                        <p className="text-lg font-semibold text-[#6F4E37] space-y-1">
                                            {order.items.map((item, i) => (
                                                <div key={i}>
                                                    {item.name} ({item.weight}) x {item.quantity}
                                                    {item.customText && (
                                                        <span className="text-[#B86B43] font-normal ml-1">
                                                            [ {item.customText} ]
                                                        </span>
                                                    )}
                                                </div>
                                            ))}
                                        </p>
                                        <p className="text-gray-600 mt-1">Items: {order.items.length}</p>
                                    </div>

                                    {/* Total Amount */}
                                    <div className="text-xl font-bold text-[#6F4E37] flex items-center gap-1">
                                        <IndianRupee size={20} /> {order.totalAmount}
                                    </div>

                                    {/* Track Order Button */}
                                    <button
                                        onClick={() => setSelectedOrder(selectedOrder?._id === order._id ? null : order)}
                                        className="bg-[#6F4E37] text-white px-4 py-2 rounded-lg hover:bg-[#54382B] transition flex items-center gap-2"
                                    >
                                        🚚 Track Order
                                    </button>
                                </div>

                                {/* Order Progress Bar */}
                                {selectedOrder?._id === order._id && (
                                    <div className="mt-6 p-4 bg-white border rounded-lg">
                                        <h2 className="text-lg font-semibold text-[#6F4E37] mb-4">Order Tracking</h2>
                                        <div className="flex items-center justify-between relative">
                                            {progressStages.map((stage, index) => {
                                                const isCompleted = index < currentStep;
                                                const isCurrent = index === currentStep;
                                                const isPending = index > currentStep;
                                                return (
                                                    <div
                                                        key={index}
                                                        className="flex flex-col items-center text-center w-1/4 relative z-10"
                                                    >
                                                        <div
                                                            className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 text-white
                                                                ${
                                                                    isCompleted
                                                                        ? 'bg-green-500'
                                                                        : isCurrent
                                                                        ? `${getStageColor(index)} animate-pulse`
                                                                        : 'bg-gray-300 text-gray-600'
                                                                }`}
                                                        >
                                                            {isCompleted ? '✔' : isCurrent ? index + 1 : index + 1}
                                                        </div>
                                                        <p
                                                            className={`text-sm font-medium ${
                                                                isCompleted
                                                                    ? 'text-green-600'
                                                                    : isCurrent
                                                                    ? 'text-black'
                                                                    : 'text-gray-400'
                                                            }`}
                                                        >
                                                            {stage}
                                                        </p>
                                                    </div>
                                                );
                                            })}
                                            {/* Progress Line */}
                                            <div className="absolute top-4 left-4 right-4 h-1 bg-gray-300 z-0">
                                                <div
                                                    className="h-1 bg-green-500"
                                                    style={{
                                                        width: ['0%', '33%', '66%', '100%'][currentStep],
                                                        transition: 'width 0.3s ease-in-out',
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Invoice Download */}
                                <button
                                    onClick={() => downloadInvoice(order._id)}
                                    className="mt-4 bg-[#6F4E37] text-white px-4 py-2 rounded-lg hover:bg-[#54382B] transition"
                                >
                                    📄 Download Invoice
                                </button>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <p className="text-gray-600 mt-4">No orders found</p>
            )}
        </div>
    );
};

export default OrderSummary;
