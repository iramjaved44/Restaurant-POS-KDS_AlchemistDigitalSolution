import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle, ChefHat, CheckCircle2, Flame, ArrowRight } from 'lucide-react';
import { updateOrderStatus, getKdsThreshold, setKdsThreshold } from '../services/apiService';

function formatElapsed(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')} mins`;
}

export default function KdsBoard({ orders, onRefresh }) {
  const [now, setNow] = useState(Date.now());
  const [thresholdMins, setThresholdMins] = useState(() => getKdsThreshold());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleThresholdChange = (val) => {
    const num = Math.max(1, Number(val) || 15);
    setThresholdMins(num);
    setKdsThreshold(num);
  };

  const handleMoveStatus = async (orderId, nextStatus) => {
    await updateOrderStatus(orderId, nextStatus);
    onRefresh();
  };

  const columns = [
    {
      key: 'New',
      title: 'New Orders',
      subtitle: 'Incoming tickets waiting for line chef',
      accent: 'border-amber-500/40',
      badgeBg: 'bg-amber-500/15 text-[#f5b82e]',
      nextStatus: 'Preparing',
      actionLabel: 'Start Preparing'
    },
    {
      key: 'Preparing',
      title: 'Preparing',
      subtitle: 'Active on wok, grill & pizza oven',
      accent: 'border-orange-500/40',
      badgeBg: 'bg-orange-500/15 text-[#f96316]',
      nextStatus: 'Ready',
      actionLabel: 'Mark Ready for Pickup'
    },
    {
      key: 'Ready',
      title: 'Ready for Pickup',
      subtitle: 'Synced with POS & Table floor status',
      accent: 'border-emerald-500/40',
      badgeBg: 'bg-emerald-500/15 text-emerald-400',
      nextStatus: 'Completed',
      actionLabel: 'Complete / Handed Over'
    }
  ];

  return (
    <div className="space-y-6">
      {/* KDS Header & Configurable Threshold Control */}
      <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-orange-500/15 text-[#f96316] flex items-center justify-center">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-white">
              Live Kitchen Display System (KDS)
            </h2>
            <p className="text-xs text-stone-400">
              Real-time ticket queue with automatic delay alerts and POS synchronization
            </p>
          </div>
        </div>

        {/* Configurable Delay Alert Threshold */}
        <div className="flex items-center gap-3 bg-[#120d0a] border border-[#32261e] px-4 py-2.5 rounded-xl">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <label className="text-xs font-semibold text-stone-300 whitespace-nowrap">
            Alert Threshold (mins):
          </label>
          <input
            type="number"
            min="1"
            max="60"
            value={thresholdMins}
            onChange={(e) => handleThresholdChange(e.target.value)}
            className="w-16 bg-[#1e1712] border border-[#3a2d24] rounded-lg px-2 py-1 text-xs font-bold text-center text-[#f5b82e] focus:outline-none focus:border-[#f96316]"
          />
        </div>
      </div>

      {/* 3-Column Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {columns.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.key);
          return (
            <div
              key={col.key}
              className={`bg-[#17110d] border ${col.accent} rounded-2xl p-4 flex flex-col min-h-[540px]`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#2a2019]">
                <div>
                  <h3 className="font-display font-bold text-base text-white">{col.title}</h3>
                  <p className="text-[11px] text-stone-400">{col.subtitle}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${col.badgeBg}`}>
                  {colOrders.length}
                </span>
              </div>

              {/* Ticket Cards */}
              <div className="space-y-4 flex-1">
                {colOrders.length === 0 ? (
                  <div className="h-40 border border-dashed border-[#2c211a] rounded-xl flex items-center justify-center text-xs text-stone-500">
                    No tickets in {col.title}
                  </div>
                ) : (
                  colOrders.map((order) => {
                    const elapsedMs = now - order.createdAt;
                    const elapsedMins = elapsedMs / 60000;
                    const isOverdue = col.key !== 'Ready' && elapsedMins >= thresholdMins;
                    const isWarning =
                      col.key !== 'Ready' &&
                      !isOverdue &&
                      elapsedMins >= thresholdMins * 0.7;

                    return (
                      <div
                        key={order.id}
                        className={`rounded-2xl p-4 border-2 transition-all space-y-3 ${
                          isOverdue
                            ? 'bg-rose-950/35 border-rose-500 shadow-lg shadow-rose-950/40'
                            : isWarning
                            ? 'bg-amber-950/30 border-amber-500'
                            : 'bg-[#201813] border-[#33271e]'
                        }`}
                      >
                        {/* Ticket Header: Order ID + Elapsed Timer */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-extrabold text-base text-white">
                              {order.orderNumber}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#120d0a] border border-[#3a2d24] text-[#f5b82e]">
                              {order.orderType === 'Dine-In'
                                ? order.tableName
                                : order.orderType}
                            </span>
                          </div>

                          <div
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                              isOverdue
                                ? 'bg-rose-600 text-white animate-pulse'
                                : isWarning
                                ? 'bg-amber-500 text-black'
                                : 'bg-[#120d0a] text-stone-200'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>{formatElapsed(elapsedMs)}</span>
                          </div>
                        </div>

                        {isOverdue && (
                          <div className="text-[11px] font-bold text-rose-300 flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-rose-400" />
                            <span>Exceeded {thresholdMins}m prep threshold! Prioritize ticket.</span>
                          </div>
                        )}

                        {/* Itemized List with Custom Notes */}
                        <div className="space-y-2 pt-1 border-t border-white/10">
                          {order.items.map((item, idx) => (
                            <div
                              key={item.uid || idx}
                              className="bg-[#140f0b]/80 rounded-xl p-2.5 border border-white/5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="font-bold text-xs text-white">
                                  <span className="text-[#f96316] mr-1.5">{item.qty}×</span>
                                  {item.name}
                                </div>
                                <span className="text-[11px] text-stone-400 shrink-0">
                                  {item.variant}
                                </span>
                              </div>
                              {item.addons?.length > 0 && (
                                <div className="text-[11px] text-amber-300 mt-1">
                                  + {item.addons.join(', ')}
                                </div>
                              )}
                              {item.notes && (
                                <div className="mt-1.5 px-2 py-1 rounded-md bg-orange-500/15 border border-orange-500/30 text-[11px] font-semibold text-orange-300">
                                  Note: {item.notes}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Action Button to Move Status */}
                        <button
                          type="button"
                          onClick={() => handleMoveStatus(order.id, col.nextStatus)}
                          className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                            col.key === 'New'
                              ? 'bg-[#f5b82e] hover:bg-amber-400 text-[#140f0b]'
                              : col.key === 'Preparing'
                              ? 'bg-emerald-500 hover:bg-emerald-400 text-[#140f0b]'
                              : 'bg-[#2c211a] hover:bg-[#3a2c22] text-white'
                          }`}
                        >
                          {col.key === 'Ready' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <ArrowRight className="w-4 h-4" />
                          )}
                          <span>{col.actionLabel}</span>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
