import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { MerchItem } from '../../types';

const MerchManagementPage: React.FC = () => {
  const { merchItems, addMerchItem, updateMerchItem, deleteMerchItem } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MerchItem | null>(null);

  const openModal = (item: MerchItem | null = null) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSave = (itemData: Omit<MerchItem, 'id'>) => {
    if (editingItem) {
      updateMerchItem({ ...itemData, id: editingItem.id });
    } else {
      addMerchItem(itemData);
    }
    closeModal();
  };

  const handleDelete = (id: number) => {
      if (window.confirm('Are you sure you want to delete this merchandise item?')) {
          deleteMerchItem(id);
      }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Manage Merchandise</h1>
        <button
          onClick={() => openModal()}
          className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark"
        >
          Add New Item
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
            {merchItems.map(item => (
                <div key={item.id} className="relative group bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm overflow-hidden">
                    <img src={item.imageUrl} alt={item.name} className="h-48 w-full object-cover"/>
                    <div className="p-4">
                        <h3 className="font-bold text-gray-800 dark:text-gray-100">{item.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                        <p className="text-lg font-semibold text-gray-800 dark:text-gray-100 mt-2">${item.price.toFixed(2)}</p>
                    </div>
                     <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openModal(item)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow text-indigo-600 dark:text-indigo-400 hover:bg-gray-100 dark:hover:bg-gray-600">
                            <span className="material-icons text-base">edit</span>
                        </button>
                         <button onClick={() => handleDelete(item.id)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-600">
                            <span className="material-icons text-base">delete</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {isModalOpen && <MerchFormModal item={editingItem} onSave={handleSave} onClose={closeModal} />}
    </div>
  );
};

interface MerchFormModalProps {
    item: MerchItem | null;
    onSave: (itemData: Omit<MerchItem, 'id'>) => void;
    onClose: () => void;
}

const MerchFormModal: React.FC<MerchFormModalProps> = ({ item, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: item?.name || '',
        price: item?.price || 0,
        imageUrl: item?.imageUrl || '',
        category: item?.category || '',
        purchaseLimit: item?.purchaseLimit || undefined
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
        const payload = {
            ...formData,
            price: Number(formData.price)
        };
        onSave(payload);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6">{item ? 'Edit Item' : 'Add New Item'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium">Item Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Price</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} required placeholder="e.g., 25.00" min="0" step="0.01" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Image URL</label>
                        <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Category</label>
                        <input type="text" name="category" value={formData.category} onChange={handleChange} required placeholder="e.g., Apparel" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Purchase Limit</label>
                        <input type="number" name="purchaseLimit" value={formData.purchaseLimit ?? ''} onChange={handleChange} min="1" placeholder="Optional" className="w-full mt-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"/>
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

export default MerchManagementPage;