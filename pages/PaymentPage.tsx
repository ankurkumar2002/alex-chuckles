import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAddress } from '../contexts/AddressContext';
import { Link, useNavigate } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import PaymentResultPopup from '../components/PaymentResultPopup';

// --- SVG Icon Components ---
const CreditCardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <line x1="1" y1="10" x2="23" y2="10"></line>
  </svg>
);
const PayPalIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M8.33 3H1a1 1 0 0 0-.97.755L0 4.956V20.5a1 1 0 0 0 1 1h6.639a1 1 0 0 0 .99-.858l1.323-9.918a.5.5 0 0 1 .494-.424h1.761a1 1 0 0 0 .99-.858L13.5 3.858A1 1 0 0 0 12.51 3H8.33zm11.595 5.567a.5.5 0 0 0-.495.424L18.107 19a1 1 0 0 0 .99.858H23a1 1 0 0 0 .97-.755L24 17.898V4.24a1 1 0 0 0-1-1h-4.32a1 1 0 0 0-.99.858l-1.323 9.918a.5.5 0 0 1-.495.424h-1.761a1 1 0 0 1-.99-.858L10.82 3H5.358a1 1 0 0 0-.99.858L3.045 15.78a.5.5 0 0 0 .495.424h1.761a1 1 0 0 0 .99-.858l.758-5.682a.5.5 0 0 1 .495-.424h2.529a1 1 0 0 1 .99.858L9.743 21h4.639a1 1 0 0 0 .99-.858l1.323-9.918a.5.5 0 0 1 .495-.424h1.761a1 1 0 0 0 .99-.858l.662-4.956a.5.5 0 0 0-.495-.424h-2.529a1 1 0 0 0-.99.858L15.26 15h-4.64a1 1 0 0 1-.99-.858l-1.323-9.918a.5.5 0 0 0-.495-.424H3.45a.5.5 0 0 0-.495.424L1.633 19.5H1a.5.5 0 0 1-.5-.5v-15a.5.5 0 0 1 .5-.5h7.33a.5.5 0 0 1 .495.424l1.323 9.918a1 1 0 0 0 .99.858h1.761a.5.5 0 0 0 .495-.424L15.18 3h4.32a.5.5 0 0 1 .5.5v13.658a.5.5 0 0 1-.485.495l-.015.002H19.097a.5.5 0 0 1-.495-.424l1.323-9.918a1 1 0 0 0-.99-.858h-1.761a.5.5 0 0 0-.495.424l-2.094 15.703a.5.5 0 0 0 .495.424H23.5a.5.5 0 0 0 .485-.495L24 17.898V4.24a.5.5 0 0 0-.5-.5h-4.32a.5.5 0 0 0-.495.424l-1.323 9.918a1 1 0 0 1-.99.858h-1.761a.5.5 0 0 1-.495-.424l-1.323-9.918a.5.5 0 0 0-.495-.424H8.33a.5.5 0 0 0-.495.424L6.512 13.5a1 1 0 0 1-.99.858H3.761a.5.5 0 0 1-.495-.424L1.943 3.755a.5.5 0 0 1 .495-.424h4.892a1 1 0 0 1 .99.858l1.323 9.918a.5.5 0 0 0 .495.424h1.761a1 1 0 0 0 .99-.858L13.18 3h-1.85a.5.5 0 0 0-.495.424L9.512 13.5H7.751a1 1 0 0 0-.99.858l-1.323-9.918a.5.5 0 0 1 .495-.424h4.364a.5.5 0 0 1 .495.424l1.323 9.918a1 1 0 0 0 .99.858h1.761a.5.5 0 0 0 .495-.424L19.82 3.858A.5.5 0 0 0 19.325 3H15a1 1 0 0 0-.99.858l-1.323 9.918a.5.5 0 0 1-.495.424h-1.761a1 1 0 0 1-.99-.858L8.107 4.24A.5.5 0 0 0 7.612 3H2.5a1 1 0 0 0-1 1v15.5a1 1 0 0 0 1 1h5.097a1 1 0 0 0 .99-.858l1.323-9.918a.5.5 0 0 1 .495-.424h1.761a1 1 0 0 1 .99.858l1.323 9.918a.5.5 0 0 0 .495.424H22a1 1 0 0 0 .97-.755L23 19.044V8.567h-3.075z"/>
    </svg>
);
const GooglePayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M10.38 10.03h3.24v1.83h-3.24v-1.83z" fill="#3AB1E3"></path>
        <path d="M13.62 11.85h-3.24v1.83h3.24v-1.83z" fill="#34A853"></path>
        <path d="M15.44 10.94c0-.28-.03-.55-.08-.82H8.56v3.56h5.05c.22-.61.35-1.27.35-1.95V10.94z" fill="#4285F4"></path>
        <path d="M8.56 12.77h5.03c-.22.62-.35 1.28-.35 1.95v.82c0 .28.03.55.08.82H8.56v-3.59z" fill="#FBBC04"></path>
        <path d="M7.64 10.94c.28 0 .55.03.82.08v3.56c-.27.05-.54.08-.82.08-.88 0-1.72-.18-2.5-.5v-2.56c.78-.32 1.62-.5 2.5-.5z" fill="#EA4335"></path>
    </svg>
);
const CashIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <circle cx="12" cy="12" r="4"></circle>
  </svg>
);


const PaymentPage: React.FC = () => {
    const { cartItems, getItemCount } = useCart();
    const { address } = useAddress();
    const navigate = useNavigate();
    const [selectedPayment, setSelectedPayment] = useState('credit-card');
    const [isPopupVisible, setIsPopupVisible] = useState(false);
    
    const hasMerch = cartItems.some(item => item.type === 'merch');

    const basePaymentMethods = [
        { id: 'credit-card', label: 'Credit Card', icon: CreditCardIcon },
        { id: 'paypal', label: 'PayPal', icon: PayPalIcon },
        { id: 'google-pay', label: 'Google Pay', icon: GooglePayIcon },
    ];
    
    const allPaymentMethods = hasMerch
        ? [...basePaymentMethods, { id: 'cash-on-delivery', label: 'Cash on Delivery', icon: CashIcon }]
        : basePaymentMethods;


    useEffect(() => {
        if (getItemCount() === 0) {
            navigate('/store');
        } else if (hasMerch && !address) {
            navigate('/address');
        }
    }, [getItemCount, address, hasMerch, navigate]);

    // If merch is removed from cart, and COD was selected, reset to a default payment method.
    useEffect(() => {
        if (!hasMerch && selectedPayment === 'cash-on-delivery') {
            setSelectedPayment('credit-card');
        }
    }, [hasMerch, selectedPayment]);

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const taxes = subtotal * 0.08;
    const total = subtotal + taxes;

    if (getItemCount() === 0 || (hasMerch && !address)) {
        return null;
    }

    const handleMakePayment = () => {
        setIsPopupVisible(true);
    };

    return (
        <>
            <div className="py-20 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-12">
                        <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Checkout</h1>
                    </AnimatedSection>
                    <AnimatedSection className="grid lg:grid-cols-5 gap-12">
                        {/* Payment Details */}
                        <div className="lg:col-span-3">
                           <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-light-border dark:border-dark-border">
                                <h2 className="text-2xl font-bold font-display mb-6">Payment Method</h2>
                                <div className="space-y-4">
                                    {allPaymentMethods.map(method => (
                                        <label key={method.id} className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${selectedPayment === method.id ? 'border-primary bg-primary/10' : 'border-light-border dark:border-dark-border'}`}>
                                            <input 
                                                type="radio" 
                                                name="paymentMethod" 
                                                value={method.id}
                                                checked={selectedPayment === method.id}
                                                onChange={() => setSelectedPayment(method.id)}
                                                className="h-5 w-5 text-primary focus:ring-primary-dark"
                                            />
                                            <method.icon className="ml-4 h-6 w-6 text-gray-600 dark:text-gray-400" aria-hidden="true" />
                                            <span className="ml-3 text-lg font-semibold">{method.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary & Address */}
                        <div className="lg:col-span-2">
                           <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-light-border dark:border-dark-border space-y-6">
                                {hasMerch && address && (
                                    <>
                                        <div>
                                            <h2 className="text-2xl font-bold font-display mb-4">Shipping To</h2>
                                            <div className="text-sm text-gray-600 dark:text-gray-300">
                                                <p className="font-semibold">{address.fullName}</p>
                                                <p>{address.addressLine1}</p>
                                                {address.addressLine2 && <p>{address.addressLine2}</p>}
                                                <p>{address.city}, {address.state} {address.zipCode}</p>
                                                <p>{address.phoneNumber}</p>
                                            </div>
                                            <Link to="/address" className="text-sm font-medium text-primary-dark dark:text-primary hover:underline mt-2 inline-block">Edit Address</Link>
                                        </div>
                                        <div className="border-t border-light-border dark:border-dark-border"></div>
                                    </>
                                )}

                                <div>
                                    <h2 className="text-2xl font-bold font-display mb-4">Order Summary</h2>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-gray-500 dark:text-gray-400"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                                        <div className="flex justify-between text-gray-500 dark:text-gray-400"><span>Taxes (8%)</span><span>${taxes.toFixed(2)}</span></div>
                                        <div className="border-t border-light-border dark:border-dark-border my-2"></div>
                                        <div className="flex justify-between font-bold text-2xl"><span>Total</span><span>${total.toFixed(2)}</span></div>
                                        <button onClick={handleMakePayment} className="w-full mt-4 px-6 py-4 text-lg font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105">
                                            Make Payment
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
            {isPopupVisible && <PaymentResultPopup />}
        </>
    );
};

export default PaymentPage;