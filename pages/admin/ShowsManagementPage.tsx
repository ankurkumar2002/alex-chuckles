import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Show } from '../../types';

const ShowsManagementPage: React.FC = () => {
  const { upcomingShows, pastShows, addShow, updateShow, deleteShow, cancelShow, rescheduleShow } = useData();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  
  const [currentShow, setCurrentShow] = useState<Show | null>(null);

  const allShows = [...upcomingShows, ...pastShows].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const openEditModal = (show: Show | null = null) => {
    setCurrentShow(show);
    setIsEditModalOpen(true);
  };
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setCurrentShow(null);
  };
  
  const openRescheduleModal = (show: Show) => {
    setCurrentShow(show);
    setIsRescheduleModalOpen(true);
  };
  const closeRescheduleModal = () => {
    setIsRescheduleModalOpen(false);
    setCurrentShow(null);
  };

  const handleSave = (showData: Omit<Show, 'id' | 'isPast' | 'status'>) => {
    if (currentShow) {
      updateShow({ ...showData, id: currentShow.id, status: currentShow.status });
    } else {
      addShow(showData);
    }
    closeEditModal();
  };

  const handleReschedule = (newDate: string, newTime: string) => {
    if (currentShow) {
      const formattedDate = new Date(newDate + 'T00:00:00')
                            .toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                            .toUpperCase()
                            .replace(/(\w{3}) (\d{1,2}), (\d{4})/, '$1 $2, $3');
      rescheduleShow(currentShow.id, formattedDate, newTime);
      alert(`Show rescheduled successfully. A notification email has been sent to all ticket holders regarding the date change for "${currentShow.venue}".`);
    }
    closeRescheduleModal();
  };

  const handleCancel = (show: Show) => {
      if (window.confirm(`Are you sure you want to cancel the show at "${show.venue}" on ${show.date}? This action cannot be undone.`)) {
          cancelShow(show.id);
      }
  };

  const handleDelete = (id: number) => {
      if (window.confirm('Are you sure you want to permanently delete this show?')) {
          deleteShow(id);
      }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Manage Shows</h1>
        <button
          onClick={() => openEditModal()}
          className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark flex items-center"
        >
          <span className="material-icons mr-2 text-base">add</span>
          Add New Show
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full leading-normal">
          <thead>
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Date</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Venue</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">City</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider pr-8">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allShows.map(show => {
                let statusText: string;
                let statusColor: string;
                if (show.status === 'cancelled') {
                    statusText = 'Cancelled';
                    statusColor = 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
                } else if (show.isPast) {
                    statusText = 'Past';
                    statusColor = 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
                } else {
                    statusText = 'Upcoming';
                    statusColor = 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
                }
              return (
              <tr key={show.id}>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">{show.date}<br/><span className="text-xs text-gray-500">{show.time}</span></td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">{show.venue}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">{show.city}</td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm">
                  <span className={`px-2 py-1 font-semibold leading-tight rounded-full text-xs ${statusColor}`}>
                    {statusText}
                  </span>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 dark:border-gray-700 text-sm text-right">
                    <div className="flex justify-end items-center space-x-2">
                        {!show.isPast && show.status === 'active' && (
                            <>
                                <button onClick={() => openRescheduleModal(show)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600" title="Reschedule Show">
                                    <span className="material-icons text-base text-blue-600 dark:text-blue-400">edit_calendar</span>
                                </button>
                                <button onClick={() => handleCancel(show)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600" title="Cancel Show">
                                    <span className="material-icons text-base text-yellow-600 dark:text-yellow-400">event_busy</span>
                                </button>
                            </>
                        )}
                         <button onClick={() => openEditModal(show)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600" title="Edit Details">
                            <span className="material-icons text-base text-indigo-600 dark:text-indigo-400">edit</span>
                        </button>
                        <button onClick={() => handleDelete(show.id)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600" title="Delete Show">
                            <span className="material-icons text-base text-red-600 dark:text-red-400">delete</span>
                        </button>
                    </div>
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>

      {isEditModalOpen && <ShowFormModal show={currentShow} onSave={handleSave} onClose={closeEditModal} />}
      {isRescheduleModalOpen && currentShow && <RescheduleModal show={currentShow} onSave={handleReschedule} onClose={closeRescheduleModal} />}
    </div>
  );
};

interface ShowFormModalProps {
    show: Show | null;
    onSave: (showData: Omit<Show, 'id' | 'isPast' | 'status'>) => void;
    onClose: () => void;
}

const ShowFormModal: React.FC<ShowFormModalProps> = ({ show, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        date: show?.date ? new Date(show.date).toISOString().split('T')[0] : '',
        time: show?.time || '',
        venue: show?.venue || '',
        city: show?.city || '',
        ticketUrl: show?.ticketUrl || '',
        mapUrl: show?.mapUrl || '',
        ticketPrice: show?.ticketPrice || 0,
        purchaseLimit: show?.purchaseLimit || undefined
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        if (type === 'number') {
            if (name === 'purchaseLimit') {
                setFormData(prev => ({...prev, [name]: value === '' ? undefined : parseInt(value, 10) }));
            } else {
                 setFormData(prev => ({ ...prev, [name]: value === '' ? 0 : parseFloat(value) }));
            }
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Convert YYYY-MM-DD back to 'MMM DD, YYYY' format
        const formattedDate = new Date(formData.date + 'T00:00:00')
                            .toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                            .toUpperCase()
                            .replace(/(\w{3}) (\d{1,2}), (\d{4})/, '$1 $2, $3');
        onSave({ ...formData, ticketPrice: Number(formData.ticketPrice), date: formattedDate });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6">{show ? 'Edit Show Details' : 'Add New Show'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                          <label className="block text-sm font-medium">Date</label>
                          <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                      </div>
                      <div>
                          <label className="block text-sm font-medium">Time</label>
                          <input type="text" name="time" value={formData.time} onChange={handleChange} required placeholder="e.g., 8:00 PM" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                      </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Venue</label>
                        <input type="text" name="venue" value={formData.venue} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium">City</label>
                        <input type="text" name="city" value={formData.city} onChange={handleChange} required placeholder="e.g., New York, NY" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium">Ticket Price ($)</label>
                            <input type="number" name="ticketPrice" value={formData.ticketPrice} onChange={handleChange} required min="0" step="0.01" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Purchase Limit</label>
                            <input type="number" name="purchaseLimit" value={formData.purchaseLimit ?? ''} onChange={handleChange} min="1" placeholder="Optional" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Ticket URL</label>
                        <input type="text" name="ticketUrl" value={formData.ticketUrl} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Map URL</label>
                        <input type="text" name="mapUrl" value={formData.mapUrl} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-600 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

interface RescheduleModalProps {
    show: Show;
    onSave: (newDate: string, newTime: string) => void;
    onClose: () => void;
}

const RescheduleModal: React.FC<RescheduleModalProps> = ({ show, onSave, onClose }) => {
    const [date, setDate] = useState(show.date ? new Date(show.date).toISOString().split('T')[0] : '');
    const [time, setTime] = useState(show.time || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(date, time);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-2">Reschedule Show</h2>
                <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">For: {show.venue}</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium">New Date</label>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">New Time</label>
                        <input type="text" value={time} onChange={(e) => setTime(e.target.value)} required placeholder="e.g., 8:00 PM" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-600 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark">Confirm & Notify</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ShowsManagementPage;