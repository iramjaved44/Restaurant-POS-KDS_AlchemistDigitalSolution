import React, { useState } from 'react';
import {
  TrendingUp,
  ShoppingBag,
  CheckCircle,
  Plus,
  Edit3,
  Trash2,
  X,
  RotateCcw,
  Receipt,
  Printer,
  AlertTriangle
} from 'lucide-react';
import {
  saveMenuItem,
  toggleMenuItemAvailability,
  deleteMenuItem,
  resetDemoData
} from '../services/apiService';

export default function ManagerDashboard({ menu, orders, onRefresh, onOpenReceipt }) {
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [statusBanner, setStatusBanner] = useState('');

  const [formState, setFormState] = useState({
    name: '',
    category: 'Karahi & BBQ',
    price: '',
    prepTime: '15',
    image: '',
    description: '',
    available: true
  });

  // Daily Sales Summary Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid');
  const collectedRevenue = paidOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const avgOrderValue = orders.length ? Math.round(totalRevenue / orders.length) : 0;

  const showNotice = (msg) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(''), 3500);
  };

  const openAddModal = () => {
    setEditingItem(null);
    setFormState({
      name: '',
      category: 'Karahi & BBQ',
      price: '',
      prepTime: '15',
      image:
        'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
      description: '',
      available: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormState({
      name: item.name,
      category: item.category,
      price: String(item.price),
      prepTime: String(item.prepTime || 15),
      image: item.image,
      description: item.description,
      available: item.available
    });
    setIsModalOpen(true);
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.price) return;

    await saveMenuItem({
      id: editingItem?.id,
      name: formState.name.trim(),
      category: formState.category,
      price: Number(formState.price),
      prepTime: Number(formState.prepTime) || 15,
      image:
        formState.image.trim() ||
        'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
      description: formState.description.trim() || 'Freshly prepared signature dish.',
      available: formState.available,
      variants: editingItem?.variants || [{ name: 'Regular', priceDelta: 0 }],
      addons: editingItem?.addons || [{ name: 'Extra Sauce / Raita', price: 100 }]
    });

    setIsModalOpen(false);
    await onRefresh();
    showNotice(editingItem ? 'Dish updated successfully.' : 'New dish added to menu.');
  };

  const handleToggleStock = async (id) => {
    await toggleMenuItemAvailability(id);
    await onRefresh();
  };

  const handleDelete = async (id) => {
    await deleteMenuItem(id);
    await onRefresh();
    showNotice('Dish removed from menu.');
  };

  const handleConfirmResetDemo = async () => {
    await resetDemoData();
    await onRefresh();
    setShowResetConfirm(false);
    showNotice('Demo data reset to default menu, floor tables & active kitchen orders.');
  };

  return (
    <div className="space-y-6">
      {statusBanner && (
        <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between">
          <span>{statusBanner}</span>
          <button onClick={() => setStatusBanner('')} className="text-emerald-200 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Daily Sales Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5">
          <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
            <span>Today&apos;s Gross Sales</span>
            <TrendingUp className="w-4 h-4 text-[#f96316]" />
          </div>
          <div className="font-display font-extrabold text-2xl text-white mt-2">
            PKR {totalRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-400 mt-1">
            Collected: PKR {collectedRevenue.toLocaleString()}
          </div>
        </div>

        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5">
          <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
            <span>Total Orders Today</span>
            <ShoppingBag className="w-4 h-4 text-[#f5b82e]" />
          </div>
          <div className="font-display font-extrabold text-2xl text-white mt-2">
            {orders.length} Orders
          </div>
          <div className="text-[11px] text-stone-400 mt-1">
            Dine-In, Takeaway &amp; Delivery
          </div>
        </div>

        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5">
          <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
            <span>Average Ticket Size</span>
            <TrendingUp className="w-4 h-4 text-sky-400" />
          </div>
          <div className="font-display font-extrabold text-2xl text-white mt-2">
            PKR {avgOrderValue.toLocaleString()}
          </div>
          <div className="text-[11px] text-stone-400 mt-1">Including 15% GST</div>
        </div>

        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5">
          <div className="flex items-center justify-between text-stone-400 text-xs font-semibold">
            <span>Active Menu Items</span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display font-extrabold text-2xl text-white mt-2">
            {menu.filter((m) => m.available).length} / {menu.length}
          </div>
          <div className="text-[11px] text-stone-400 mt-1">Live on POS &amp; Customer Menu</div>
        </div>
      </div>

      {/* Menu Management Header */}
      <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl text-white">
            Menu &amp; Availability Management
          </h2>
          <p className="text-xs text-stone-400">
            Add new dishes, update pricing, or toggle real-time kitchen availability
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2.5 rounded-xl bg-[#261d17] hover:bg-[#342820] text-stone-300 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={openAddModal}
            className="px-4 py-2.5 rounded-xl bg-[#f96316] hover:bg-[#ff7329] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-lg shadow-orange-600/20"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Dish</span>
          </button>
        </div>
      </div>

      {/* Order Receipts — Print or Download PDF */}
      <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#f5b82e]" />
              <span>Order Receipts (Print &amp; PDF Download)</span>
            </h3>
            <p className="text-xs text-stone-400">
              Open any order invoice to print thermal copy or download PDF receipt
            </p>
          </div>
          {orders[0] && onOpenReceipt && (
            <button
              type="button"
              onClick={() => onOpenReceipt(orders[0])}
              className="px-4 py-2 rounded-xl bg-[#f5b82e] text-black hover:bg-amber-400 text-xs font-extrabold inline-flex items-center gap-1.5 self-start sm:self-auto transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Open Latest Receipt ({orders[0].orderNumber})</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="bg-[#140f0b] border border-[#2e231c] rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-white">{ord.orderNumber}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-[#f5b82e]">
                    {ord.orderType}
                  </span>
                </div>
                <div className="text-xs text-stone-400 mt-1">
                  {ord.tableName ? `${ord.tableName} • ` : ''}
                  {ord.paymentStatus} ({ord.paymentMethod})
                </div>
                <div className="text-xs font-extrabold text-[#f96316] mt-1">
                  PKR {(ord.total || 0).toLocaleString()}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenReceipt && onOpenReceipt(ord)}
                className="px-3 py-2 rounded-xl bg-[#261d17] hover:bg-[#f96316] text-stone-200 hover:text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Receipt / PDF</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items Table */}
      <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2e231c] text-[11px] font-bold uppercase tracking-wider text-stone-400 bg-[#150f0c]">
                <th className="py-3.5 px-4">Dish</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Base Price</th>
                <th className="py-3.5 px-4">Availability</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#281e18] text-sm">
              {menu.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-11 h-11 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <div className="font-bold text-white text-sm">{item.name}</div>
                        <div className="text-xs text-stone-400 line-clamp-1 max-w-xs">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#120d0a] border border-[#32261e] text-[#f5b82e]">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-white">
                    PKR {item.price.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleToggleStock(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                        item.available
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {item.available ? 'In Stock' : 'Unavailable'}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="p-2 rounded-lg bg-[#261d17] hover:bg-[#352920] text-stone-200"
                        title="Edit Dish"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                        title="Delete Dish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reset Demo Data Confirmation Modal */}
      {showResetConfirm && (
        <div
          onClick={() => setShowResetConfirm(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b1410] border border-[#382b22] rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-[#f5b82e] flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Reset Demo Data?
              </h3>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                This will restore all default Pakistani menu items, Islamabad floor tables, and sample KDS/POS orders. Any custom changes will be reset.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#261d17] hover:bg-[#33271e] text-stone-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmResetDemo}
                className="flex-1 py-2.5 rounded-xl bg-[#f96316] hover:bg-[#ff7329] text-white text-xs font-bold"
              >
                Yes, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Item Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b1410] border border-[#382b22] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-white">
                {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#2a2019] text-stone-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-stone-400 mb-1">Dish Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Chicken White Handi"
                  className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-400 mb-1">Category</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3 py-2.5 text-sm text-white"
                  >
                    <option>Karahi &amp; BBQ</option>
                    <option>Biryani &amp; Rice</option>
                    <option>Burgers</option>
                    <option>Pizzas</option>
                    <option>Drinks</option>
                    <option>Desserts</option>
                    <option>Deals</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-400 mb-1">
                    Price (PKR)
                  </label>
                  <input
                    type="number"
                    required
                    min="50"
                    value={formState.price}
                    onChange={(e) => setFormState({ ...formState, price: e.target.value })}
                    placeholder="1450"
                    className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-400 mb-1">Image URL</label>
                <input
                  type="url"
                  value={formState.image}
                  onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-400 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="Short description of ingredients and flavor..."
                  className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#f96316] hover:bg-[#ff7329] text-white font-bold text-sm"
              >
                {editingItem ? 'Save Changes' : 'Add Dish to Menu'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
