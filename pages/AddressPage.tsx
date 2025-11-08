import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAddress } from '../contexts/AddressContext';
import { useCart } from '../contexts/CartContext';
import AnimatedSection from '../components/AnimatedSection';

const AddressPage: React.FC = () => {
  const { address, setAddress } = useAddress();
  const { getItemCount } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: address?.fullName || '',
    addressLine1: address?.addressLine1 || '',
    addressLine2: address?.addressLine2 || '',
    city: address?.city || '',
    state: address?.state || '',
    zipCode: address?.zipCode || '',
    phoneNumber: address?.phoneNumber || '',
  });

  useEffect(() => {
    if (getItemCount() === 0) {
      navigate('/store');
    }
  }, [getItemCount, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAddress(formData);
    navigate('/payment');
  };

  if (getItemCount() === 0) return null;

  return (
    <div className="py-20 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Shipping Address</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Where should we send your awesome stuff?
          </p>
        </AnimatedSection>
        <AnimatedSection>
          <div className="p-8 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-light-border dark:border-dark-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Full Name</label>
                <input type="text" name="fullName" id="fullName" value={formData.fullName} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
              </div>

              <div>
                <label htmlFor="addressLine1" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Address Line 1</label>
                <input type="text" name="addressLine1" id="addressLine1" value={formData.addressLine1} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
              </div>
              
               <div>
                <label htmlFor="addressLine2" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Address Line 2 <span className="text-xs">(Optional)</span></label>
                <input type="text" name="addressLine2" id="addressLine2" value={formData.addressLine2} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-600 dark:text-gray-300">City</label>
                    <input type="text" name="city" id="city" value={formData.city} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
                 </div>
                 <div>
                    <label htmlFor="state" className="block text-sm font-medium text-gray-600 dark:text-gray-300">State / Province</label>
                    <input type="text" name="state" id="state" value={formData.state} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
                 </div>
                 <div>
                    <label htmlFor="zipCode" className="block text-sm font-medium text-gray-600 dark:text-gray-300">ZIP / Postal Code</label>
                    <input type="text" name="zipCode" id="zipCode" value={formData.zipCode} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
                 </div>
              </div>

              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Phone Number</label>
                <input type="tel" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
              </div>

              <div className="flex justify-between items-center pt-6">
                <Link to="/cart" className="text-sm font-medium text-primary-dark dark:text-primary hover:underline">&larr; Back to Cart</Link>
                <button type="submit" className="px-8 py-3 text-base font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105">
                  Continue to Payment
                </button>
              </div>
            </form>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default AddressPage;
