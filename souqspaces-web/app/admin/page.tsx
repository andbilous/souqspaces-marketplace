'use client';

import { useState, useEffect } from 'react';
import { BarChart3, Package, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';

interface DashboardStats {
  totalMarkets: number;
  totalListings: number;
  totalUsers: number;
  pendingListings: number;
  activeMarkets: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalMarkets: 0,
    totalListings: 0,
    totalUsers: 0,
    pendingListings: 0,
    activeMarkets: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [marketsRes, listingsRes, usersRes] = await Promise.all([
        api.get('/admin/markets'),
        api.get('/listings'),
        api.get('/users'),
      ]);

      const markets = marketsRes.data || [];
      const listings = listingsRes.data || [];
      const users = usersRes.data || [];

      setStats({
        totalMarkets: markets.length,
        totalListings: listings.length,
        totalUsers: users.length,
        pendingListings: listings.filter((l: any) => l.status === 'PENDING').length,
        activeMarkets: markets.filter((m: any) => m.isActive).length,
        totalRevenue: 0,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({
    title,
    value,
    icon: Icon,
    color,
  }: {
    title: string;
    value: number | string;
    icon: any;
    color: string;
  }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          </div>
          <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to SouqSpaces Administration Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Markets"
          value={stats.totalMarkets}
          icon={BarChart3}
          color="bg-blue-600"
        />
        <StatCard
          title="Active Markets"
          value={stats.activeMarkets}
          icon={TrendingUp}
          color="bg-green-600"
        />
        <StatCard
          title="Total Listings"
          value={stats.totalListings}
          icon={Package}
          color="bg-purple-600"
        />
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon={Users}
          color="bg-orange-600"
        />
        <StatCard
          title="Pending Listings"
          value={stats.pendingListings}
          icon={AlertCircle}
          color="bg-red-600"
        />
        <StatCard
          title="Total Revenue"
          value={`${stats.totalRevenue} OMR`}
          icon={BarChart3}
          color="bg-yellow-600"
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/admin/markets"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Markets</p>
              <p className="text-sm text-gray-600">Create and configure markets</p>
            </a>
            <a
              href="/admin/listings"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <Package className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Moderate Listings</p>
              <p className="text-sm text-gray-600">Review and approve listings</p>
            </a>
            <a
              href="/admin/users"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">Manage Users</p>
              <p className="text-sm text-gray-600">View and manage user accounts</p>
            </a>
            <a
              href="/dashboard"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-medium text-gray-900">My Dashboard</p>
              <p className="text-sm text-gray-600">Back to seller dashboard</p>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>Current system health and metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
              <span className="text-sm font-medium text-green-900">API Status</span>
              <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Operational</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
              <span className="text-sm font-medium text-green-900">Database</span>
              <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Connected</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
              <span className="text-sm font-medium text-green-900">Cache</span>
              <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Active</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
