import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Utensils,
  Truck,
  Tag,
  CheckCircle2,
  X,
  Receipt
} from 'lucide-react';
import { createOrder, validatePromoCode } from '../services/apiService';

export default function PosTerminal({ menu, tables, onOrderCreated, onOpenReceipt }) {
  const categories = ['All', 'Karahi & BBQ', 'Biryani & Rice', 'Burgers', 'Pizzas', 'Drinks', 'Desserts', 'Deals'];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Customization Modal State
  const [customizingItem, setCustomizingItem] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [itemNotes, setItemNotes] = useState('');
  const [modalQty, setModalQty] = useState(1);

  // Cart & Order Metadata
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState('Dine-In'); // 'Dine-In' | 'Takeaway' | 'Delivery'
  const [selectedTableId, setSelectedTableId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [paymentStatus, setPaymentStatus] = useState('Unpaid');

  // Promo & Tax
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccessToast, setOrderSuccessToast] = useState('');

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && searchMatch;
    });
  }, [menu, selectedCategory, searchQuery]);

  const openCustomizeModal = (item) => {
    if (!item.available) return;
    setCustomizingItem(item);
    setSelectedVariant(item.variants?.[0] || { name: 'Regular', priceDelta: 0 });
    setSelectedAddons([]);
    setItemNotes('');
    setModalQty(1);
  };

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.name === addon.name)
        ? prev.filter((a) => a.name !== addon.name)
        : [...prev, addon]
    );
  };

  const handleAddToCart = () => {
    if (!customizingItem) return;
    const variantDelta = selectedVariant?.priceDelta || 0;
    const addonsTotal = selectedAddons.reduce((acc, a) => acc + a.price, 0);
    const unitPrice = customizingItem.price + variantDelta + addonsTotal;

    const cartEntry = {
      uid: `${customizingItem.id}-${Date.now()}`,
      itemId: customizingItem.id,
      name: customizingItem.name,
      variant: selectedVariant?.name || 'Regular',
      addons: selectedAddons.map((a) => a.name),
      notes: itemNotes.trim(),
      qty: modalQty,
      unitPrice
    };

    setCart((prev) => [...prev, cartEntry]);
    setCustomizingItem(null);
  };

  const updateCartQty = (uid, delta) => {
    setCart((prev) =>
      prev
        .map((entry) => (entry.uid === uid ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0)
    );
  };

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    const check = validatePromoCode(appliedPromo.code, subtotal);
    return check.valid ? check.discount : 0;
  }, [appliedPromo, subtotal]);

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round(taxableAmount * 0.15); // 15% GST
  const grandTotal = taxableAmount + taxAmount;

  const handleApplyPromo = () => {
    setPromoError('');
    const result = validatePromoCode(promoInput, subtotal);
    if (!result.valid) {
      setAppliedPromo(null);
      setPromoError('Invalid promo. Try ARF10, ISLAMABAD15, or FLAT300.');
      return;
    }
    setAppliedPromo(result);
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    if (orderType === 'Dine-In' && !selectedTableId) {
      alert('Please select an available table for Dine-In orders.');
      return;
    }

    setSubmitting(true);
    const selectedTable = tables.find((t) => t.id === selectedTableId);

    const newOrder = await createOrder({
      orderType,
      tableId: selectedTableId,
      tableName: selectedTable ? selectedTable.name : '',
      customerName: customerName.trim() || 'Walk-in Guest',
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
      paymentStatus: orderType === 'Dine-In' ? paymentStatus : 'Paid',
      items: cart,
      subtotal,
      discount: discountAmount,
      promoCode: appliedPromo?.code || '',
      tax: taxAmount,
      total: grandTotal
    });

    setSubmitting(false);
    setCart([]);
    setSelectedTableId('');
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryAddress('');
    setAppliedPromo(null);
    setPromoInput('');
    setOrderSuccessToast(`Order ${newOrder.orderNumber} sent to Kitchen KDS!`);
    setTimeout(() => setOrderSuccessToast(''), 4000);
    onOrderCreated();
    onOpenReceipt(newOrder);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* LEFT 8 COLUMNS — Menu Categories, Search & Item Cards */}
      <div className="xl:col-span-8 space-y-5">
        {/* Top Bar: Search & Category Pills */}
        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-xl text-white">POS Order Terminal</h2>
              <p className="text-xs text-stone-400">
                Select dishes to customize variants, add-ons, and kitchen instructions
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu item..."
                className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#f96316]"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-[#f96316] text-white shadow-md shadow-orange-600/20'
                    : 'bg-[#120d0a] text-stone-300 border border-[#2d221b] hover:border-[#f96316]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Success Toast */}
        {orderSuccessToast && (
          <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{orderSuccessToast}</span>
          </div>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={!item.available}
              onClick={() => openCustomizeModal(item)}
              className={`text-left rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                item.available
                  ? 'bg-[#1b1410] border-[#2f241d] hover:border-[#f96316] hover:shadow-lg active:scale-[0.99]'
                  : 'bg-[#16110e] border-[#251d17] opacity-55 cursor-not-allowed'
              }`}
            >
              <div>
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-black/75 text-[#f5b82e] text-[11px] font-semibold px-2.5 py-0.5 rounded-lg">
                    {item.category}
                  </span>
                  {!item.available && (
                    <span className="absolute inset-0 bg-black/60 flex items-center justify-center font-bold text-xs uppercase tracking-wider text-rose-400">
                      Out of Stock
                    </span>
                  )}
                </div>
                <div className="p-3.5">
                  <h3 className="font-bold text-sm text-white line-clamp-1">{item.name}</h3>
                  <p className="text-xs text-stone-400 line-clamp-2 mt-1">{item.description}</p>
                </div>
              </div>

              <div className="px-3.5 pb-3.5 pt-2 flex items-center justify-between border-t border-[#291f19]">
                <span className="font-extrabold text-sm text-[#f5b82e]">
                  PKR {item.price.toLocaleString()}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#f96316]">
                  <Plus className="w-3.5 h-3.5" /> Add
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT 4 COLUMNS — Live Order Cart, Order Type/Table Selector & Calculation Engine */}
      <div className="xl:col-span-4">
        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5 sticky top-20 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#2c211a] pb-3">
            <h3 className="font-display font-bold text-lg text-white">Current Order</h3>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-500/15 text-[#f96316]">
              {cart.reduce((s, i) => s + i.qty, 0)} Items
            </span>
          </div>

          {/* Order Type Toggle: Dine-In / Takeaway / Delivery */}
          <div className="grid grid-cols-3 gap-2 bg-[#120d0a] p-1.5 rounded-xl border border-[#2d221b]">
            {[
              { id: 'Dine-In', icon: Utensils },
              { id: 'Takeaway', icon: ShoppingBag },
              { id: 'Delivery', icon: Truck }
            ].map((type) => {
              const Icon = type.icon;
              const active = orderType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setOrderType(type.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    active
                      ? 'bg-[#f96316] text-white shadow'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{type.id}</span>
                </button>
              );
            })}
          </div>

          {/* Conditional Table Grid (for Dine-In) or Customer Fields */}
          {orderType === 'Dine-In' ? (
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2">
                Select Available Table
              </label>
              <div className="grid grid-cols-4 gap-2">
                {tables.map((tbl) => {
                  const isAvailable = tbl.status === 'Available';
                  const isSelected = selectedTableId === tbl.id;
                  return (
                    <button
                      key={tbl.id}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => setSelectedTableId(tbl.id)}
                      className={`py-2 px-1 rounded-xl border text-center transition ${
                        isSelected
                          ? 'bg-[#f5b82e] border-[#f5b82e] text-[#140f0b] font-extrabold'
                          : isAvailable
                          ? 'bg-[#120d0a] border-[#32261e] text-white hover:border-[#f5b82e]'
                          : 'bg-[#140f0b] border-[#241b15] text-stone-600 cursor-not-allowed'
                      }`}
                    >
                      <div className="text-xs font-bold">{tbl.id}</div>
                      <div className="text-[10px] opacity-80">{tbl.capacity}p</div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Customer Name (e.g. Ali Raza)"
                className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#f96316]"
              />
              {orderType === 'Delivery' && (
                <>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone (e.g. 0300-1234567)"
                    className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#f96316]"
                  />
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Islamabad Address (e.g. House 12, St 4, F-7/2)"
                    className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#f96316]"
                  />
                </>
              )}
            </div>
          )}

          {/* Cart Items List */}
          <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1">
            {cart.length === 0 ? (
              <div className="text-center py-8 text-stone-500 text-xs border border-dashed border-[#2f241d] rounded-xl">
                Cart is empty. Click any menu item to add.
              </div>
            ) : (
              cart.map((entry) => (
                <div
                  key={entry.uid}
                  className="bg-[#120d0a] border border-[#2c211a] rounded-xl p-3 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-xs text-white">{entry.name}</div>
                      <div className="text-[11px] text-[#f5b82e]">{entry.variant}</div>
                      {entry.addons.length > 0 && (
                        <div className="text-[11px] text-stone-400">
                          + {entry.addons.join(', ')}
                        </div>
                      )}
                      {entry.notes && (
                        <div className="text-[11px] text-orange-400 italic mt-0.5">
                          Note: &ldquo;{entry.notes}&rdquo;
                        </div>
                      )}
                    </div>
                    <div className="font-bold text-xs text-white shrink-0">
                      PKR {(entry.unitPrice * entry.qty).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateCartQty(entry.uid, -1)}
                        className="w-6 h-6 rounded-lg bg-[#231b16] hover:bg-[#32261e] flex items-center justify-center text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{entry.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(entry.uid, 1)}
                        className="w-6 h-6 rounded-lg bg-[#231b16] hover:bg-[#32261e] flex items-center justify-center text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => updateCartQty(entry.uid, -entry.qty)}
                      className="text-stone-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Promo Code Input */}
          <div className="pt-2 border-t border-[#2c211a]">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo (ARF10, FLAT300)"
                  className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl pl-8 pr-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-[#f5b82e]"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-3.5 py-2 rounded-xl bg-[#29201a] hover:bg-[#382b22] text-xs font-bold text-[#f5b82e]"
              >
                Apply
              </button>
            </div>
            {promoError && <p className="text-[11px] text-rose-400 mt-1">{promoError}</p>}
            {appliedPromo && (
              <p className="text-[11px] text-emerald-400 mt-1">
                Applied: {appliedPromo.label} (-PKR {discountAmount.toLocaleString()})
              </p>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                Payment Mode
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Cash">Cash</option>
                <option value="Card">Debit / Credit Card</option>
                <option value="Easypaisa / Raast">Easypaisa / Raast</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                Billing Status
              </label>
              <select
                value={orderType === 'Dine-In' ? paymentStatus : 'Paid'}
                disabled={orderType !== 'Dine-In'}
                onChange={(e) => setPaymentStatus(e.target.value)}
                className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3 py-2 text-xs text-white disabled:opacity-60"
              >
                <option value="Unpaid">Pay After Meal</option>
                <option value="Paid">Paid Upfront</option>
              </select>
            </div>
          </div>

          {/* Totals Breakdown */}
          <div className="bg-[#120d0a] border border-[#2c211a] rounded-xl p-3.5 space-y-1.5 text-xs">
            <div className="flex justify-between text-stone-400">
              <span>Subtotal</span>
              <span>PKR {subtotal.toLocaleString()}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount ({appliedPromo?.code})</span>
                <span>- PKR {discountAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-400">
              <span>GST (15%)</span>
              <span>PKR {taxAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-[#291f19]">
              <span>Grand Total</span>
              <span className="text-[#f5b82e]">PKR {grandTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Submit Order Button */}
          <button
            type="button"
            disabled={cart.length === 0 || submitting}
            onClick={handlePlaceOrder}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#f96316] to-[#ea580c] hover:from-[#ff7329] hover:to-[#f96316] disabled:opacity-40 text-white font-bold text-sm shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 transition"
          >
            <Receipt className="w-4 h-4" />
            <span>{submitting ? 'Sending to Kitchen...' : 'Place Order & Print Receipt'}</span>
          </button>
        </div>
      </div>

      {/* ITEM CUSTOMIZATION MODAL */}
      {customizingItem && (
        <div
          onClick={() => setCustomizingItem(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1b1410] border border-[#382b22] rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#f5b82e] uppercase">
                  Customize Dish
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  {customizingItem.name}
                </h3>
              </div>
              <button
                onClick={() => setCustomizingItem(null)}
                className="w-8 h-8 rounded-full bg-[#2a2019] text-stone-300 flex items-center justify-center hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Variants */}
            {customizingItem.variants?.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                  1. Select Portion / Size
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {customizingItem.variants.map((variant) => {
                    const active = selectedVariant?.name === variant.name;
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`p-3 rounded-xl border text-left transition ${
                          active
                            ? 'bg-orange-500/15 border-[#f96316] text-white'
                            : 'bg-[#120d0a] border-[#2e231c] text-stone-300'
                        }`}
                      >
                        <div className="font-bold text-xs">{variant.name}</div>
                        <div className="text-[11px] text-[#f5b82e] mt-0.5">
                          {variant.priceDelta === 0
                            ? `PKR ${customizingItem.price.toLocaleString()}`
                            : `+PKR ${variant.priceDelta.toLocaleString()}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add-ons */}
            {customizingItem.addons?.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                  2. Optional Add-Ons
                </label>
                <div className="space-y-2">
                  {customizingItem.addons.map((addon) => {
                    const checked = selectedAddons.some((a) => a.name === addon.name);
                    return (
                      <button
                        key={addon.name}
                        type="button"
                        onClick={() => toggleAddon(addon)}
                        className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-xs transition ${
                          checked
                            ? 'bg-amber-500/15 border-[#f5b82e] text-white'
                            : 'bg-[#120d0a] border-[#2e231c] text-stone-300'
                        }`}
                      >
                        <span className="font-medium">{addon.name}</span>
                        <span className="text-[#f5b82e] font-bold">+PKR {addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Kitchen Special Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                3. Kitchen Instructions / Notes
              </label>
              <input
                type="text"
                value={itemNotes}
                onChange={(e) => setItemNotes(e.target.value)}
                placeholder='e.g. "No onions", "Extra spicy", "Less oil"'
                className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#f96316]"
              />
            </div>

            {/* Quantity & Add CTA */}
            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#2c211a]">
              <div className="flex items-center gap-3 bg-[#120d0a] border border-[#2e231c] rounded-xl px-3 py-2">
                <button
                  type="button"
                  onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                  className="text-stone-300 hover:text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-sm w-5 text-center">{modalQty}</span>
                <button
                  type="button"
                  onClick={() => setModalQty((q) => q + 1)}
                  className="text-stone-300 hover:text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-3 px-4 rounded-xl bg-[#f96316] hover:bg-[#ff7329] text-white font-bold text-xs sm:text-sm transition"
              >
                Add to Order • PKR{' '}
                {(
                  (customizingItem.price +
                    (selectedVariant?.priceDelta || 0) +
                    selectedAddons.reduce((s, a) => s + a.price, 0)) *
                  modalQty
                ).toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
