'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';

interface Market {
  id: string;
  name: string;
  country: string;
  currency: string;
  isActive: boolean;
  createdAt: string;
}

export default function MarketsPage() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    currency: 'OMR',
  });

  useEffect(() => {
    fetchMarkets();
  }, []);

  const fetchMarkets = async () => {
    try {
      const response = await api.get('/admin/markets');
      setMarkets(response.data || []);
    } catch (error) {
      console.error('Failed to fetch markets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMarket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post('/admin/markets', formData);
      setMarkets([...markets, response.data]);
      setFormData({ name: '', country: '', currency: 'OMR' });
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create market:', error);
      alert('Failed to create market');
    }
  };

  const handleToggleMarket = async (marketId: string, isActive: boolean) => {
    try {
      const endpoint = isActive ? 'deactivate' : 'activate';
      await api.post(`/admin/markets/${marketId}/${endpoint}`);
      setMarkets(
        markets.map((m) =>
          m.id === marketId ? { ...m, isActive: !isActive } : m
        )
      );
    } catch (error) {
      console.error('Failed to toggle market:', error);
    }
  };

  const handleDeleteMarket = async (marketId: string) => {
    if (!confirm('Are you sure you want to delete this market?')) return;

    try {
      await api.delete(`/admin/markets/${marketId}`);
      setMarkets(markets.filter((m) => m.id !== marketId));
    } catch (error) {
      console.error('Failed to delete market:', error);
      alert('Failed to delete market');
    }
  };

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Markets Management</h1>
          <p className="text-gray-600 mt-1">Create and manage marketplace regions</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Market</span>
        </Button>
      </div>

      {/* Create Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Market</CardTitle>
            <CardDescription>Add a new marketplace region</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateMarket} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Market Name
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., Oman Marketplace"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., Oman"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Currency
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., OMR"
                    value={formData.currency}
                    onChange={(e) =>
                      setFormData({ ...formData, currency: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="flex space-x-2">
                <Button type="submit">Create Market</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Markets List */}
      <Card>
        <CardHeader>
          <CardTitle>Active Markets</CardTitle>
          <CardDescription>
            {markets.length} market{markets.length !== 1 ? 's' : ''} configured
          </CardDescription>
        </CardHeader>
        <CardContent>
          {markets.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No markets created yet</p>
              <Button onClick={() => setShowForm(true)}>Create First Market</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Market Name
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Country
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Currency
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Created
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {markets.map((market) => (
                    <tr
                      key={market.id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4 font-medium text-gray-900">
                        {market.name}
                      </td>
                      <td className="py-3 px-4 text-gray-600">{market.country}</td>
                      <td className="py-3 px-4 text-gray-600">{market.currency}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            market.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {market.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(market.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleToggleMarket(market.id, market.isActive)
                            }
                            title={market.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {market.isActive ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteMarket(market.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
