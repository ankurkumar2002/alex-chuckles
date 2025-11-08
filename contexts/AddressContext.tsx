import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Address } from '../types';

interface AddressContextType {
  address: Address | null;
  setAddress: (address: Address) => void;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [address, setAddressState] = useState<Address | null>(() => {
    try {
      const localData = localStorage.getItem('shippingAddress');
      return localData ? JSON.parse(localData) : null;
    } catch (error) {
      console.error("Could not parse address data from localStorage", error);
      return null;
    }
  });

  const setAddress = (newAddress: Address) => {
    setAddressState(newAddress);
    localStorage.setItem('shippingAddress', JSON.stringify(newAddress));
  };

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'shippingAddress') {
        try {
          const newAddress = event.newValue ? JSON.parse(event.newValue) : null;
          setAddressState(newAddress);
        } catch (error) {
           console.error("Could not parse address data from storage event", error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  return (
    <AddressContext.Provider value={{ address, setAddress }}>
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = (): AddressContextType => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};
