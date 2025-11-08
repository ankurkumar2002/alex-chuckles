import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
);
const MinusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.036-2.134H8.716c-1.126 0-2.036.954-2.036 2.134v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
);
const TicketIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 11l-4 4l4 4"/><path d="M5 15h14"/><path d="M15 11l4 4l-4 4"/></svg>
);


const CartPage: React.FC = () => {
    const { cartItems, updateQuantity, removeFromCart } = useCart();
    const navigate = useNavigate();
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const taxes = subtotal * 0.08; // Example 8% tax
    const total = subtotal + taxes;
    
    const hasMerch = cartItems.some(item => item.type === 'merch');

    const handleCheckout = () => {
        if (hasMerch) {
            navigate('/address');
        } else {
            navigate('/payment');
        }
    };
    
    if (cartItems.length === 0) {
        return (
            <div className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <AnimatedSection>
                        <span className="material-icons text-8xl text-gray-300 dark:text-gray-600">
                            shopping_cart
                        </span>
                        <h1 className="mt-4 text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Your Cart is Empty</h1>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
                            Looks like you haven't added anything to your cart yet.
                        </p>
                        <Link to="/store" className="mt-8 inline-block px-8 py-4 text-lg font-bold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105">
                            Continue Shopping
                        </Link>
                    </AnimatedSection>
                </div>
            </div>
        )
    }

    return (
        <div className="py-20 bg-light-bg dark:bg-dark-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Shopping Cart</h1>
                </AnimatedSection>
                <AnimatedSection className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map(item => {
                            const isLimitReached = item.purchaseLimit ? item.quantity >= item.purchaseLimit : false;
                            return (
                                <div key={item.id} className="flex flex-col sm:flex-row items-center p-4 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-light-border dark:border-dark-border">
                                    {item.type === 'merch' ? (
                                        <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md flex-shrink-0" />
                                    ) : (
                                        <div className="w-24 h-24 bg-primary/10 dark:bg-primary/20 rounded-md flex-shrink-0 flex items-center justify-center">
                                            <TicketIcon className="w-12 h-12 text-primary" />
                                        </div>
                                    )}
                                    <div className="ml-0 mt-4 sm:ml-6 sm:mt-0 flex-grow text-center sm:text-left">
                                        <h2 className="text-lg font-bold">{item.name}</h2>
                                        {item.type === 'ticket' && item.showDetails && (
                                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                                <p>{item.showDetails.venue}, {item.showDetails.city}</p>
                                                <p>{item.showDetails.date}</p>
                                            </div>
                                        )}
                                        <p className="text-md font-semibold text-primary">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500"><MinusIcon className="w-4 h-4" /></button>
                                        <input type="number" value={item.quantity} readOnly className="w-12 text-center bg-transparent font-bold" />
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                                            disabled={isLimitReached}
                                            title={isLimitReached ? `Purchase limit of ${item.purchaseLimit} reached` : 'Increase quantity'}
                                            className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed">
                                            <PlusIcon className={`w-4 h-4 ${isLimitReached ? 'text-gray-400 dark:text-gray-500' : 'text-light-text dark:text-dark-text'}`} />
                                        </button>
                                    </div>
                                    <p className="w-24 text-center font-bold text-lg mx-4 mt-4 sm:mt-0">${(item.price * item.quantity).toFixed(2)}</p>
                                    <button onClick={() => removeFromCart(item.id)} className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20 text-red-500" title="Remove Item"><TrashIcon className="w-6 h-6" /></button>
                                </div>
                            )
                        })}
                    </div>
                    <div className="lg:col-span-1">
                        <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-light-border dark:border-dark-border space-y-4">
                            <h2 className="text-2xl font-bold font-display">Order Summary</h2>
                            <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Taxes (8%)</span>
                                <span>${taxes.toFixed(2)}</span>
                            </div>
                             <div className="border-t border-light-border dark:border-dark-border my-2"></div>
                             <div className="flex justify-between font-bold text-xl">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <button onClick={handleCheckout} className="w-full mt-4 block text-center px-6 py-3 text-base font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
};

export default CartPage;
