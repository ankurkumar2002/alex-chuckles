import React, { useState, useEffect } from 'react';

const LOCAL_STORAGE_KEY = 'hasSeenWelcomePopup';

const WelcomePopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!hasSeen) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, 'true');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex justify-center items-center p-4">
      <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-xl p-8 w-full max-w-lg text-light-text dark:text-dark-text animate-fade-in-up">
        <h2 className="text-2xl font-bold font-display text-primary mb-4">Welcome!</h2>
        <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>Thanks for visiting! Please note that this website is a demonstration project and is still under active development and testing. We're working hard to make it better and better.</p>
            <p className="font-semibold">This website is available for purchase!</p>
            <p>If you're interested in owning this site or would like custom changes made for your own project, please feel free to reach out.</p>
            <p>
                Contact us at: <a href="mailto:singhankur68385@gmail.com" className="font-bold text-primary hover:underline">singhankur68385@gmail.com</a>
            </p>
        </div>
        <div className="mt-6 text-right">
          <button 
            onClick={handleClose} 
            className="px-6 py-2 text-base font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePopup;
