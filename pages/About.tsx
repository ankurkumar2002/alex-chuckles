import React from 'react';
import { galleryImages, comedianImageUrl } from '../data';
import AnimatedSection from '../components/AnimatedSection';

const About: React.FC = () => {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">About Alex Chuckles</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            The story behind the mic.
          </p>
        </AnimatedSection>
        
        <AnimatedSection className="mt-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="relative w-full">
                <div className="aspect-w-3 aspect-h-2">
                    <img className="object-cover rounded-2xl shadow-2xl" src="./assets/images/hero_image_alex.png" alt="Alex Chuckles portrait" />
                </div>
            </div>
            <div className="mt-8 lg:mt-0">
                <div className="text-lg text-gray-500 dark:text-gray-400 space-y-6">
                    <p>
                        From humble beginnings at open mic nights to headlining sold-out theaters, Alex Chuckles has carved a unique path in the world of stand-up comedy. Born with a natural gift for storytelling and a keen eye for the absurdities of everyday life, Alex's comedy resonates with audiences from all walks of life.
                    </p>
                    <p>
                        Alex's big break came after winning the "Funniest Person in the World" competition, leading to a debut comedy special on a major streaming platform. The special, "Chaos Coordinator," was met with critical acclaim and introduced Alex's hilarious and heartfelt comedy to a global audience.
                    </p>
                    <h3 className="text-2xl font-bold font-display text-light-text dark:text-dark-text pt-4 border-t border-light-border dark:border-dark-border">Career Highlights</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-500 dark:text-gray-400">
                        <li>Winner, "Funniest Person in the World" 2021</li>
                        <li>Netflix Special: "Chaos Coordinator"</li>
                        <li>Featured at Just For Laughs Festival</li>
                        <li>Multiple appearances on late-night talk shows</li>
                        <li>Sold-out North American Tour 2023</li>
                    </ul>
                </div>
            </div>
        </AnimatedSection>

        <AnimatedSection className="mt-24">
            <h2 className="text-3xl font-extrabold font-display tracking-tight text-center sm:text-4xl">Performance Gallery</h2>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {galleryImages.map((image) => (
                    <div key={image.id} className="group aspect-w-1 aspect-h-1 rounded-2xl overflow-hidden shadow-lg">
                        <img 
                            src={image.src} 
                            alt={image.alt} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    </div>
                ))}
            </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default About;