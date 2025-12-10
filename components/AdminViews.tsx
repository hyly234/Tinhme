import React, { useState } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Users } from 'lucide-react';
import AdminDashboardHome from './admin/AdminDashboardHome';
import AdminProducts from './admin/AdminProducts';
import AdminOrders from './admin/AdminOrders';
import AdminUsers from './admin/AdminUsers';

export const AdminLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'users'>('dashboard');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:block">
        <div className="p-6">
          <h1 className="text-xl font-serif font-bold tracking-tight">TinhMe <span className="text-xs font-sans font-normal text-gray-500 block">Admin Panel</span></h1>
        </div>
        <nav className="px-4 space-y-1">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-gray-100 text-black font-medium' : 'text-gray-500 hover:bg-gray-50'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-gray-100 text-black font-medium' : 'text-gray-500 hover:bg-gray-50'}`}>
            <Package size={20} /> Products
          </button>
          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-gray-100 text-black font-medium' : 'text-gray-500 hover:bg-gray-50'}`}>
            <ShoppingCart size={20} /> Orders
          </button>
          <button onClick={() => setActiveTab('users')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-gray-100 text-black font-medium' : 'text-gray-500 hover:bg-gray-50'}`}>
            <Users size={20} /> Users
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto h-screen">
        {activeTab === 'dashboard' && <AdminDashboardHome />}
        {activeTab === 'products' && <AdminProducts />}
        {activeTab === 'orders' && <AdminOrders />}
        {activeTab === 'users' && <AdminUsers />}
      </main>
    </div>
  );
};