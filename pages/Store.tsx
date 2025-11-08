import React from 'react';
import MerchCard from '../components/MerchCard';
import AnimatedSection from '../components/AnimatedSection';
import { useData } from '../contexts/DataContext';

const Store: React.FC = () => {
  const { merchItems } = useData();

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Official Merch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Get your hands on exclusive gear. Wear your laughter.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mt-16">
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {merchItems.map(item => (
              <MerchCard key={item.id} item={item} />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Store;