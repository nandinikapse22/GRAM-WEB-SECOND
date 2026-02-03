import { useState } from 'react';
import Footer from '../components/Footer';

interface Item {
  id: number;
  name: string;
  currentStock: number;
  minStock: number;
  supplier: string;
  lastUpdated: string;
}

function Inventory() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: 'Stationery', currentStock: 50, minStock: 20, supplier: 'ABC Supplies', lastUpdated: '2024-12-20' },
    { id: 2, name: 'Cleaning Supplies', currentStock: 10, minStock: 15, supplier: 'XYZ Corp', lastUpdated: '2024-12-18' },
    { id: 3, name: 'Office Chairs', currentStock: 25, minStock: 10, supplier: 'Furniture Ltd', lastUpdated: '2024-12-15' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [formData, setFormData] = useState({ name: '', currentStock: 0, minStock: 0, supplier: '' });

  const handleAddItem = () => {
    setEditingItem(null);
    setFormData({ name: '', currentStock: 0, minStock: 0, supplier: '' });
    setShowModal(true);
  };

  const handleEditItem = (item: Item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      currentStock: item.currentStock,
      minStock: item.minStock,
      supplier: item.supplier,
    });
    setShowModal(true);
  };

  const handleSaveItem = () => {
    if (editingItem) {
      setItems(items.map(item => item.id === editingItem.id ? { ...item, ...formData, lastUpdated: new Date().toISOString().split('T')[0] } : item));
    } else {
      const newItem: Item = {
        id: Math.max(...items.map(i => i.id)) + 1,
        ...formData,
        lastUpdated: new Date().toISOString().split('T')[0],
      };
      setItems([...items, newItem]);
    }
    setShowModal(false);
  };

  const handleDeleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const lowStockItems = items.filter(item => item.currentStock < item.minStock);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-900 text-white py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Inventory Management System</h1>
          <p className="text-lg">Gram Panchayat / Office Administration</p>
        </div>
      </header>

      {/* Action Bar */}
      <div className="bg-white py-4 border-b border-gray-300">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            {lowStockItems.length > 0 && (
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium border border-red-300">
                Low Stock Alert: {lowStockItems.length} items
              </span>
            )}
          </div>
          <button
            onClick={handleAddItem}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-medium"
          >
            Add New Item
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-300 overflow-x-auto">
          <table className="w-full min-w-max">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Sr No</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Item Name</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Current Stock</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Minimum Stock</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Supplier</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Last Updated</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-800 border-b border-gray-300">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr
                  key={item.id}
                  className={`hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${item.currentStock < item.minStock ? 'bg-red-50 border-l-4 border-red-500' : ''}`}
                >
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">{index + 1}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">{item.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">
                    {item.currentStock < item.minStock ? (
                      <span className="font-bold text-red-600">{item.currentStock} <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded ml-2">LOW STOCK</span></span>
                    ) : (
                      item.currentStock
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">{item.minStock}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">{item.supplier}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">{item.lastUpdated}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 border-b border-gray-300">
                    <button
                      onClick={() => handleEditItem(item)}
                      className="text-blue-600 hover:text-blue-800 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-4">
            <div className="bg-blue-900 text-white px-6 py-4 rounded-t-lg">
              <h2 className="text-xl font-bold">{editingItem ? 'Update Item' : 'Add New Item'}</h2>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Stock</label>
                <input
                  type="number"
                  value={formData.currentStock}
                  onChange={(e) => setFormData({ ...formData, currentStock: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Stock</label>
                <input
                  type="number"
                  value={formData.minStock}
                  onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Supplier</label>
                <input
                  type="text"
                  value={formData.supplier}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveItem}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Inventory;