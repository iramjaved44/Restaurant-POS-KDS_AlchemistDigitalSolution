import React, { useState } from 'react';
import { Users, CheckCircle2, CreditCard, Printer, Clock } from 'lucide-react';
import { settlePayment } from '../services/apiService';

export default function TableFloorMap({ tables, orders, onRefresh, onOpenReceipt }) {
  const [selectedTable, setSelectedTable] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [settling, setSettling] = useState(false);

  const activeOrder = selectedTable?.activeOrderId
    ? orders.find((o) => o.id === selectedTable.activeOrderId)
    : null;

  const handleSettleBill = async () => {
    if (!activeOrder) return;
    setSettling(true);
    const settled = await settlePayment(activeOrder.id, paymentMethod);
    setSettling(false);
    setSelectedTable(null);
    onRefresh();
    if (settled) {
      onOpenReceipt(settled);
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'Available') {
      return {
        card: 'bg-[#1b1410] border-emerald-500/40 hover:border-emerald-400',
        pill: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      };
    }
    if (status === 'Occupied') {
      return {
        card: 'bg-[#221812] border-[#f96316]/60 hover:border-[#f96316]',
        pill: 'bg-orange-500/15 text-[#f96316] border-orange-500/30'
      };
    }
    return {
      card: 'bg-[#241b11] border-[#f5b82e] hover:border-amber-300',
      pill: 'bg-amber-500/20 text-[#f5b82e] border-amber-500/40'
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT 8 COLUMNS — Visual Floor Map Grid */}
      <div className="lg:col-span-8 space-y-5">
        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-white">
              Visual Dining Floor Map
            </h2>
            <p className="text-xs text-stone-400">
              Click any occupied or billing-pending table to inspect active order and settle bill
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Available
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#f96316]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f96316]" /> Occupied
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#f5b82e]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f5b82e]" /> Billing Pending
            </span>
          </div>
        </div>

        {/* Floor Tables Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {tables.map((table) => {
            const styles = getStatusBadge(table.status);
            const tableOrder = table.activeOrderId
              ? orders.find((o) => o.id === table.activeOrderId)
              : null;
            const isSelected = selectedTable?.id === table.id;

            return (
              <button
                key={table.id}
                type="button"
                onClick={() => setSelectedTable(table)}
                className={`text-left rounded-2xl p-5 border-2 transition-all flex flex-col justify-between min-h-[175px] ${
                  styles.card
                } ${isSelected ? 'ring-2 ring-white/60 scale-[1.01]' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display font-extrabold text-lg text-white">
                      {table.name}
                    </div>
                    <div className="text-[11px] text-stone-400">{table.zone}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-300 bg-[#120d0a] px-2.5 py-1 rounded-lg">
                    <Users className="w-3.5 h-3.5 text-[#f5b82e]" />
                    {table.capacity}
                  </span>
                </div>

                <div className="space-y-2 pt-4">
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full border ${styles.pill}`}
                  >
                    {table.status}
                  </span>

                  {tableOrder ? (
                    <div className="text-xs text-stone-300 flex items-center justify-between pt-1 border-t border-white/10">
                      <span className="font-bold">{tableOrder.orderNumber}</span>
                      <span className="text-[#f5b82e] font-extrabold">
                        PKR {tableOrder.total.toLocaleString()}
                      </span>
                    </div>
                  ) : (
                    <div className="text-[11px] text-stone-500 pt-1">Ready for guests</div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT 4 COLUMNS — Selected Table Order & Bill Settlement */}
      <div className="lg:col-span-4">
        <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-5 sticky top-20 space-y-4">
          <h3 className="font-display font-bold text-lg text-white border-b border-[#2c211a] pb-3">
            Table Order &amp; Settlement
          </h3>

          {!selectedTable ? (
            <div className="py-12 text-center text-xs text-stone-400 border border-dashed border-[#2f241d] rounded-xl">
              Select a table on the floor map to inspect details or settle its bill.
            </div>
          ) : !activeOrder ? (
            <div className="py-10 text-center space-y-2">
              <CheckCircle2 className="w-9 h-9 text-emerald-400 mx-auto" />
              <div className="font-bold text-white text-base">{selectedTable.name} is Available</div>
              <p className="text-xs text-stone-400">
                Capacity: {selectedTable.capacity} Seats • {selectedTable.zone}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-[#120d0a] p-3.5 rounded-xl border border-[#2c211a]">
                <div>
                  <div className="font-extrabold text-base text-white">
                    {activeOrder.orderNumber}
                  </div>
                  <div className="text-xs text-stone-400">
                    {selectedTable.name} • Kitchen: {activeOrder.status}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-[#f5b82e]">
                  <Clock className="w-3.5 h-3.5" /> {activeOrder.status}
                </span>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {activeOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between text-xs bg-[#120d0a] p-2.5 rounded-xl"
                  >
                    <div>
                      <div className="font-bold text-white">
                        {item.qty}× {item.name}
                      </div>
                      <div className="text-[11px] text-stone-400">{item.variant}</div>
                    </div>
                    <div className="font-bold text-stone-200">
                      PKR {(item.unitPrice * item.qty).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="bg-[#120d0a] border border-[#2c211a] rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span>PKR {activeOrder.subtotal.toLocaleString()}</span>
                </div>
                {activeOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>- PKR {activeOrder.discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-400">
                  <span>GST (15%)</span>
                  <span>PKR {activeOrder.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-extrabold text-base text-white pt-2 border-t border-[#291f19]">
                  <span>Total Payable</span>
                  <span className="text-[#f5b82e]">
                    PKR {activeOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1.5">
                  Settlement Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-[#120d0a] border border-[#32261e] rounded-xl px-3.5 py-2.5 text-xs text-white"
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Debit / Credit Card</option>
                  <option value="Easypaisa / Raast">Easypaisa / Raast</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenReceipt(activeOrder)}
                  className="py-3 px-3 rounded-xl bg-[#2a2019] hover:bg-[#382b22] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Bill</span>
                </button>
                <button
                  type="button"
                  disabled={settling}
                  onClick={handleSettleBill}
                  className="py-3 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#140f0b] font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{settling ? 'Settling...' : 'Settle & Free'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
