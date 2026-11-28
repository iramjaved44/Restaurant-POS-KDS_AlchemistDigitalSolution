import React, { useState } from 'react';
import {
  LayoutGrid,
  ChefHat,
  UtensilsCrossed,
  BarChart3,
  LogOut,
  Flame
} from 'lucide-react';
import PosTerminal from './PosTerminal';
import KdsBoard from './KdsBoard';
import TableFloorMap from './TableFloorMap';
import ManagerDashboard from './ManagerDashboard';
import ThermalReceiptModal from './ThermalReceiptModal';

/**
 * Staff Operations Workspace
 * Role-scoped navigation:
 * - Cashier: Only Cashier POS & Table Floor Map (no KDS or Manager Ops tabs exposed)
 * - Kitchen (KDS): Kitchen KDS board
 * - Manager: Full access across Manager Ops, Cashier POS, Table Floor Map & Kitchen KDS
 */
export default function StaffPortal({
  currentUser,
  onLogout,
  menu,
  tables,
  orders,
  onRefresh
}) {
  const defaultView = currentUser?.defaultView || 'cashier';
  const [activeTab, setActiveTab] = useState(defaultView);
  const [receiptOrder, setReceiptOrder] = useState(null);

  const activeKdsCount = orders.filter((o) => o.status === 'New' || o.status === 'Preparing').length;

  const getAllowedTabs = () => {
    if (defaultView === 'cashier') {
      return [
        { id: 'cashier', label: 'Cashier POS', icon: LayoutGrid },
        { id: 'tables', label: 'Table Floor Map', icon: UtensilsCrossed }
      ];
    }
    if (defaultView === 'kds') {
      return [
        { id: 'kds', label: 'Kitchen KDS', icon: ChefHat, badge: activeKdsCount }
      ];
    }
    return [
      { id: 'manager', label: 'Manager Ops', icon: BarChart3 },
      { id: 'cashier', label: 'Cashier POS', icon: LayoutGrid },
      { id: 'tables', label: 'Table Floor Map', icon: UtensilsCrossed },
      { id: 'kds', label: 'Kitchen KDS', icon: ChefHat, badge: activeKdsCount }
    ];
  };

  const navTabs = getAllowedTabs();

  return (
    <div className="min-h-screen bg-[#120d0a] text-white">
      {/* Clean Operational Top Bar */}
      <header className="sticky top-0 z-30 bg-[#17110d]/95 backdrop-blur-md border-b border-[#2c211a] px-4 sm:px-6 py-3">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Brand & Terminal Identifier */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f5b82e] to-[#f96316] flex items-center justify-center text-[#120d0a]">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="font-display font-extrabold text-base leading-none text-white">
                ARF Flavors <span className="text-[#f5b82e]">POS &amp; KDS</span>
              </div>
              <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Sync • POS-COUNTER-01</span>
              </div>
            </div>
          </div>

          {/* Role-Scoped View Tabs */}
          <div className="flex items-center gap-1.5 bg-[#120d0a] p-1.5 rounded-2xl border border-[#2d221b] overflow-x-auto">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition ${
                    active
                      ? 'bg-[#f96316] text-white shadow-md shadow-orange-600/20'
                      : 'text-stone-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        active ? 'bg-white text-[#f96316]' : 'bg-[#f5b82e] text-black'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Staff Profile & Switch Staff */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2.5 bg-[#1e1712] border border-[#2f241d] px-3 py-1.5 rounded-xl">
              <div
                className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${currentUser.avatarBg}`}
              >
                {currentUser.initials}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-none">{currentUser.name}</div>
                <div className="text-[10px] text-stone-400 mt-0.5">{currentUser.role}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="px-3.5 py-2 rounded-xl bg-[#261d17] hover:bg-rose-600/20 hover:text-rose-300 border border-[#35281f] text-stone-300 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Switch Staff</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Operational Workspace */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'cashier' && (
          <PosTerminal
            menu={menu}
            tables={tables}
            onOrderCreated={onRefresh}
            onOpenReceipt={(order) => setReceiptOrder(order)}
          />
        )}

        {activeTab === 'tables' && (
          <TableFloorMap
            tables={tables}
            orders={orders}
            onRefresh={onRefresh}
            onOpenReceipt={(order) => setReceiptOrder(order)}
          />
        )}

        {activeTab === 'kds' && <KdsBoard orders={orders} onRefresh={onRefresh} />}

        {activeTab === 'manager' && (
          <ManagerDashboard
            menu={menu}
            orders={orders}
            onRefresh={onRefresh}
            onOpenReceipt={(order) => setReceiptOrder(order)}
          />
        )}
      </main>

      {/* Printable Thermal Receipt Modal */}
      <ThermalReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
    </div>
  );
}
