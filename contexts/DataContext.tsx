import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Show, MerchItem, Testimonial, GalleryImage } from '../types';
import { 
    upcomingShows as initialUpcomingShows,
    pastShows as initialPastShows,
    merchItems as initialMerchItems,
    testimonials as initialTestimonials,
    galleryImages as initialGalleryImages
} from '../data';

interface DataContextType {
  upcomingShows: Show[];
  pastShows: Show[];
  merchItems: MerchItem[];
  testimonials: Testimonial[];
  galleryImages: GalleryImage[];
  addShow: (show: Omit<Show, 'id' | 'status' | 'isPast'>) => void;
  updateShow: (show: Show) => void;
  deleteShow: (id: number) => void;
  cancelShow: (id: number) => void;
  rescheduleShow: (id: number, newDate: string, newTime: string) => void;
  addMerchItem: (item: Omit<MerchItem, 'id'>) => void;
  updateMerchItem: (item: MerchItem) => void;
  deleteMerchItem: (id: number) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [allShows, setAllShows] = useState<Show[]>([...initialUpcomingShows, ...initialPastShows]);
  const [upcomingShows, setUpcomingShows] = useState<Show[]>([]);
  const [pastShows, setPastShows] = useState<Show[]>([]);
  const [merchItems, setMerchItems] = useState<MerchItem[]>(initialMerchItems);

  useEffect(() => {
    const isShowPast = (dateStr: string): boolean => {
        const date = new Date(dateStr + 'T23:59:59');
        return date < new Date();
    }

    const upcoming: Show[] = [];
    const past: Show[] = [];
    
    allShows.forEach(show => {
        const isPast = isShowPast(show.date);
        if (isPast) {
            past.push({ ...show, isPast: true });
        } else {
            upcoming.push({ ...show, isPast: false });
        }
    });

    upcoming.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    past.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    setUpcomingShows(upcoming);
    setPastShows(past);
  }, [allShows]);


  const addShow = (showData: Omit<Show, 'id' | 'status' | 'isPast'>) => {
    const newShow: Show = { ...showData, id: Date.now(), status: 'active' };
    setAllShows(prev => [...prev, newShow]);
  };

  const updateShow = (updatedShow: Show) => {
    setAllShows(prev => prev.map(s => s.id === updatedShow.id ? updatedShow : s));
  };

  const deleteShow = (id: number) => {
    setAllShows(prev => prev.filter(s => s.id !== id));
  };
  
  const cancelShow = (id: number) => {
    setAllShows(prev => prev.map(s => s.id === id ? { ...s, status: 'cancelled' } : s));
  };

  const rescheduleShow = (id: number, newDate: string, newTime: string) => {
    setAllShows(prev => prev.map(s => s.id === id ? { ...s, date: newDate, time: newTime } : s));
  };

  const addMerchItem = (itemData: Omit<MerchItem, 'id'>) => {
      const newItem: MerchItem = { ...itemData, id: Date.now() };
      setMerchItems(prev => [...prev, newItem]);
  };

  const updateMerchItem = (updatedItem: MerchItem) => {
      setMerchItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };
  
  const deleteMerchItem = (id: number) => {
      setMerchItems(prev => prev.filter(item => item.id !== id));
  };


  const value: DataContextType = {
    upcomingShows,
    pastShows,
    merchItems,
    testimonials: initialTestimonials,
    galleryImages: initialGalleryImages,
    addShow,
    updateShow,
    deleteShow,
    cancelShow,
    rescheduleShow,
    addMerchItem,
    updateMerchItem,
    deleteMerchItem
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};