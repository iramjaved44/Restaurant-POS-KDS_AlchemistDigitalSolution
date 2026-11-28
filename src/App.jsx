import React, { useState, useEffect, useCallback } from 'react';
import { initializeStore, getMenu, getTables, getOrders } from './services/apiService';
import CustomerHome from './components/CustomerHome';
import StaffLogin from './components/StaffLogin';
import StaffPortal from './components/StaffPortal';

function isStaffRoute() {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return (
    path.startsWith('/staff') ||
    path.startsWith('/pos') ||
    hash.startsWith('#/staff') ||
    hash.startsWith('#staff') ||
    params.get('portal') === 'staff'
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState(() => (isStaffRoute() ? 'login' : 'home'));
  const [currentUser, setCurrentUser] = useState(null);
  const [menu, setMenu] = useState([]);
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);

  const loadAllData = useCallback(async () => {
    const [menuData, tablesData, ordersData] = await Promise.all([
      getMenu(),
      getTables(),
      getOrders()
    ]);
    setMenu(menuData);
    setTables(tablesData);
    setOrders(ordersData);
  }, []);

  useEffect(() => {
    initializeStore();
    loadAllData();

    const handleSync = () => loadAllData();
    window.addEventListener('arf-pos-sync', handleSync);
    window.addEventListener('storage', handleSync);

    return () => {
      window.removeEventListener('arf-pos-sync', handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [loadAllData]);

  const handleOpenStaffLogin = () => {
    setCurrentUser(null);
    setViewMode('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentUser(null);
    setViewMode('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (staff) => {
    setCurrentUser(staff);
    setViewMode('portal');
  };

  // Switch Staff inside StaffPortal returns to StaffLogin so another user can clock in
  const handleSwitchStaff = () => {
    setCurrentUser(null);
    setViewMode('login');
  };

  if (viewMode === 'login') {
    return (
      <StaffLogin
        onLoginSuccess={handleLoginSuccess}
        onBackToHome={handleBackToHome}
      />
    );
  }

  if (viewMode === 'portal' && currentUser) {
    return (
      <StaffPortal
        currentUser={currentUser}
        onLogout={handleSwitchStaff}
        menu={menu}
        tables={tables}
        orders={orders}
        onRefresh={loadAllData}
      />
    );
  }

  return <CustomerHome menu={menu} onOpenStaffLogin={handleOpenStaffLogin} />;
}
