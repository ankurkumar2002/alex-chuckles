import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';

const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);

// IMPORTANT: Replace this with your own Web3Forms Access Key.
// 1. Go to https://web3forms.com/
// 2. Enter your email: singhankur68385@gmail.com
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

const Contact: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionStatus(null);

        if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
             setSubmissionStatus({ type: 'error', message: "Form not configured. Please add your Web3Forms access key in pages/Contact.tsx." });
             setIsSubmitting(false);
             return;
        }

        const formData = new FormData(e.target as HTMLFormElement);
        formData.append("access_key", WEB3FORMS_ACCESS_KEY);
        formData.append("subject", "New Contact Form Submission from Alex Chuckles Website");
        formData.append("from_name", "Alex Chuckles Website");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: json
            });

            const result = await response.json();

            if (result.success) {
                setSubmissionStatus({ type: 'success', message: 'Message sent successfully! Thanks for reaching out.' });
                (e.target as HTMLFormElement).reset();
            } else {
                console.error("Submission failed:", result);
                setSubmissionStatus({ type: 'error', message: result.message || 'An error occurred. Please try again.' });
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setSubmissionStatus({ type: 'error', message: 'A network error occurred. Please try again later.' });
        } finally {
            setIsSubmitting(false);
        }
    };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Get In Touch</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Have a question, a booking inquiry, or just want to say hi? Drop a line.
          </p>
        </AnimatedSection>

        <div className="mt-16 grid md:grid-cols-2 gap-16 p-8 bg-light-card dark:bg-dark-card rounded-2xl shadow-lg">
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Full Name</label>
                <input type="text" name="name" id="name" required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Email Address</label>
                <input type="email" name="email" id="email" required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Message</label>
                <textarea id="message" name="message" rows={4} required className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-primary-dark focus:border-primary-dark"></textarea>
              </div>
              <div>
                <button type="submit" disabled={isSubmitting} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-lg text-base font-semibold text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-transform transform hover:scale-105 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
               {submissionStatus && (
                <div className={`mt-4 text-center p-3 rounded-lg text-sm ${
                  submissionStatus.type === 'success' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' 
                    : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                }`}>
                  {submissionStatus.message}
                </div>
              )}
            </form>
          </AnimatedSection>

          <AnimatedSection className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold font-display">Booking Inquiries</h2>
                <p className="mt-2 text-gray-500 dark:text-gray-400">For private events, corporate functions, and other booking inquiries, please contact my agent:</p>
                <div className="mt-4 space-y-2">
                    <div className="flex items-center">
                        <MailIcon className="flex-shrink-0 h-6 w-6 text-primary"/>
                        <a href="mailto:singhankur68385@gmail.com" className="ml-3 text-base font-medium hover:underline">singhankur68385@gmail.com</a>
                    </div>
                     <div className="flex items-center">
                        <PhoneIcon className="flex-shrink-0 h-6 w-6 text-primary"/>
                        <a href="tel:+1234567890" className="ml-3 text-base font-medium hover:underline">(123) 456-7890</a>
                    </div>
                </div>
              </div>
               <div>
                <h2 className="text-2xl font-bold font-display">Press & Media</h2>
                <p className="mt-2 text-gray-500 dark:text-gray-400">For interviews, press kits, and other media-related requests:</p>
                <div className="mt-4 flex items-center">
                    <MailIcon className="flex-shrink-0 h-6 w-6 text-primary"/>
                    <a href="mailto:singhankur68385@gmail.com" className="ml-3 text-base font-medium hover:underline">singhankur68385@gmail.com</a>
                </div>
              </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default Contact;