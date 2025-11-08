import React from 'react';
import { Show } from '../types';
import { useCart } from '../contexts/CartContext';

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
);
const MinusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
);

interface ShowCardProps {
  show: Show;
}

const DEFAULT_TICKET_PURCHASE_LIMIT = 10;

const ShowCard: React.FC<ShowCardProps> = ({ show }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  
  const ticketInCart = cartItems.find(item => item.id === `ticket-${show.id}`);
  const quantityInCart = ticketInCart ? ticketInCart.quantity : 0;
  const limit = show.purchaseLimit ?? DEFAULT_TICKET_PURCHASE_LIMIT;
  const isLimitReached = quantityInCart >= limit;

  const renderTicketActions = () => {
    if (show.status === 'cancelled') {
      return <span className="px-6 py-3 text-sm font-semibold text-red-800 bg-red-100 dark:bg-red-900/50 dark:text-red-300 rounded-full">Cancelled</span>;
    }
    if (show.isPast) {
      return <span className="px-6 py-3 text-sm font-semibold text-gray-500 bg-gray-100 dark:bg-gray-700 rounded-full">Past Show</span>;
    }

    return (
      <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
        {quantityInCart === 0 ? (
           <button
             onClick={() => addToCart(show, 1)}
             disabled={isLimitReached}
             className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105 disabled:bg-gray-400"
           >
             Add to Cart
           </button>
        ) : (
          <div className="flex flex-col items-center">
              <div className="flex items-center justify-center space-x-2">
                  <button onClick={() => updateQuantity(`ticket-${show.id}`, quantityInCart - 1)} className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                      <MinusIcon className="w-4 h-4 text-light-text dark:text-dark-text" />
                  </button>
                  <span className="text-lg font-bold w-8 text-center">{quantityInCart}</span>
                  <button 
                      onClick={() => updateQuantity(`ticket-${show.id}`, quantityInCart + 1)} 
                      disabled={isLimitReached}
                      className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed">
                      <PlusIcon className={`w-4 h-4 text-light-text dark:text-dark-text ${isLimitReached ? 'text-gray-400 dark:text-gray-500' : ''}`} />
                  </button>
              </div>
              {isLimitReached && <span className="text-xs text-red-500 mt-1">Limit of {limit} reached.</span>}
          </div>
        )}
        <a
          href={show.ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-6 py-3 text-sm text-center font-semibold text-primary-dark dark:text-primary bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 dark:hover:bg-primary/30 rounded-full transition-colors"
        >
          Buy on BookMySeat
        </a>
      </div>
    );
  };

  return (
    <div className={`flex flex-col sm:flex-row items-center justify-between p-6 bg-light-card dark:bg-dark-card rounded-2xl shadow-lg border border-light-border dark:border-dark-border transition-all duration-300 ${show.status === 'active' && !show.isPast && 'hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-1'}`}>
      <div className="flex flex-col sm:flex-row items-center text-center sm:text-left">
        <div className="flex flex-col items-center justify-center w-24 h-24 bg-primary/10 dark:bg-primary/20 rounded-full mr-0 mb-4 sm:mr-6 sm:mb-0 flex-shrink-0">
          <span className="text-sm font-bold text-primary-dark dark:text-primary uppercase tracking-wider">{show.date.split(',')[0].slice(0, 3)}</span>
          <span className="text-4xl font-black font-display text-light-text dark:text-dark-text">{show.date.split(' ')[1].replace(',', '')}</span>
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">${show.ticketPrice.toFixed(2)}</span>
        </div>
        <div>
          <h3 className="text-xl font-bold font-display text-light-text dark:text-dark-text">{show.venue}</h3>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{show.city}</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{show.time}</p>
        </div>
      </div>
      <div className="mt-6 sm:mt-0 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
        <div className="flex flex-col items-center space-y-3">
          {renderTicketActions()}
          <a href={show.mapUrl} target="_blank" rel="noopener noreferrer" className="text-center text-sm font-medium text-primary-dark dark:text-primary hover:underline">
            View Map
          </a>
        </div>
      </div>
    </div>
  );
};

export default ShowCard;