import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const PaymentResultPopup: React.FC = () => {
  const { clearCart } = useCart();
  const navigate = useNavigate();

  const handleClose = () => {
    clearCart();
    navigate('/');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex justify-center items-center p-4">
      <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-xl p-8 w-full max-w-lg text-light-text dark:text-dark-text animate-fade-in-up">
        <h2 className="text-2xl font-bold font-display text-primary mb-4">Demo Payment</h2>
        <div className="space-y-4 text-gray-600 dark:text-gray-300">
          <p>This is a demo payment confirmation. No actual transaction has occurred.</p>
          <p>We are working day and night to make this website fully functional.</p>
          <p className="font-semibold">This website is for sale!</p>
          <p>If you're interested in making this website yours, or need custom features, please contact us at:</p>
          <p>
            <a href="mailto:singhankur68385@gmail.com" className="font-bold text-primary hover:underline">singhankur68385@gmail.com</a>
          </p>
        </div>
        <div className="mt-6 text-right">
          <button 
            onClick={handleClose} 
            className="px-6 py-2 text-base font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentResultPopup;
