import React from 'react';
import { MerchItem } from '../types';
import { useCart } from '../contexts/CartContext';

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
);
const MinusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" /></svg>
);


interface MerchCardProps {
  item: MerchItem;
}

const MerchCard: React.FC<MerchCardProps> = ({ item }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  
  const itemInCart = cartItems.find(cartItem => cartItem.id === `merch-${item.id}`);
  const quantityInCart = itemInCart ? itemInCart.quantity : 0;
  const limit = item.purchaseLimit;
  const isLimitReached = limit ? quantityInCart >= limit : false;


  const handleAddToCart = () => {
    addToCart(item, 1);
  };

  const handleUpdateQuantity = (newQuantity: number) => {
      updateQuantity(`merch-${item.id}`, newQuantity);
  }

  return (
    <div className="group relative flex flex-col bg-light-card dark:bg-dark-card rounded-2xl shadow-lg border border-light-border dark:border-dark-border overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-bold font-display text-light-text dark:text-dark-text">{item.name}</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
        <div className="flex-grow"></div>
        <div className="flex justify-between items-center mt-4">
            <p className="text-lg font-bold text-light-text dark:text-dark-text">${item.price.toFixed(2)}</p>
            {quantityInCart === 0 ? (
                <button
                    onClick={handleAddToCart}
                    disabled={isLimitReached}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {isLimitReached ? 'Limit Reached' : 'Add to Cart'}
                </button>
            ) : (
                <div className="flex flex-col items-end">
                    <div className="flex items-center justify-center space-x-2">
                        <button onClick={() => handleUpdateQuantity(quantityInCart - 1)} className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                            <MinusIcon className="w-4 h-4 text-light-text dark:text-dark-text" />
                        </button>
                        <span className="text-lg font-bold w-8 text-center">{quantityInCart}</span>
                        <button 
                            onClick={() => handleUpdateQuantity(quantityInCart + 1)} 
                            disabled={isLimitReached}
                            className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed">
                            <PlusIcon className={`w-4 h-4 text-light-text dark:text-dark-text ${isLimitReached ? 'text-gray-400 dark:text-gray-500' : ''}`} />
                        </button>
                    </div>
                    {isLimitReached && <span className="text-xs text-red-500 mt-1">Limit of {limit} reached.</span>}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default MerchCard;
