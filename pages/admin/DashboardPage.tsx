import React from 'react';
import { useData } from '../../contexts/DataContext';

const DashboardCard: React.FC<{ title: string; value: string | number; icon: string }> = ({ title, value, icon }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
        <div className="p-3 bg-primary/10 rounded-full mr-4">
            <span className="material-icons text-primary text-2xl">{icon}</span>
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{value}</p>
        </div>
    </div>
);


const DashboardPage: React.FC = () => {
    const { upcomingShows, pastShows, merchItems } = useData();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <DashboardCard title="Upcoming Shows" value={upcomingShows.length} icon="event_available" />
                <DashboardCard title="Past Shows" value={pastShows.length} icon="history" />
                <DashboardCard title="Merch Items" value={merchItems.length} icon="shopping_bag" />
            </div>

            <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">Next Show</h2>
                {upcomingShows.length > 0 ? (
                    <div>
                        <p className="text-lg font-semibold">{upcomingShows[0].venue}</p>
                        <p className="text-gray-500 dark:text-gray-400">{upcomingShows[0].city}</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{upcomingShows[0].date} at {upcomingShows[0].time}</p>
                    </div>
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">No upcoming shows scheduled.</p>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;
