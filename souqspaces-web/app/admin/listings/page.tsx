'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';

interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  status: string;
  sellerId: string;
  createdAt: string;
  media?: Array<{ url: string }>;
}

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'active' | 'rejected'>(
    'all'
  );

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await api.get('/listings');
      setListings(response.data || []);
    } catch (error) {
      console.error('Failed to fetch listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (listingId: string) => {
    try {
      await api.put(`/listings/${listingId}`, { status: 'ACTIVE' });
      setListings(
        listings.map((l) =>
          l.id === listingId ? { ...l, status: 'ACTIVE' } : l
        )
      );
    } catch (error) {
      console.error('Failed to approve listing:', error);
      alert('Failed to approve listing');
    }
  };

  const handleReject = async (listingId: string) => {
    try {
      await api.put(`/listings/${listingId}`, { status: 'REJECTED' });
      setListings(
        listings.map((l) =>
          l.id === listingId ? { ...l, status: 'REJECTED' } : l
        )
      );
    } catch (error) {
      console.error('Failed to reject listing:', error);
      alert('Failed to reject listing');
    }
  };

  const handleDelete = async (listingId: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;

    try {
      await api.delete(`/listings/${listingId}`);
      setListings(listings.filter((l) => l.id !== listingId));
    } catch (error) {
      console.error('Failed to delete listing:', error);
      alert('Failed to delete listing');
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      ACTIVE: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      SOLD: 'bg-blue-100 text-blue-800',
    };
    return variants[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredListings = listings.filter((listing) => {
    if (filter === 'all') return true;
    return listing.status.toLowerCase() === filter.toLowerCase();
  });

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
        <h1 className="text-3xl font-bold text-gray-900">Listings Moderation</h1>
        <p className="text-gray-600 mt-1">Review and moderate marketplace listings</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'pending', 'active', 'rejected'] as const).map((status) => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            onClick={() => setFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            {status === 'pending' && ` (${listings.filter((l) => l.status === 'PENDING').length})`}
            {status === 'active' && ` (${listings.filter((l) => l.status === 'ACTIVE').length})`}
            {status === 'rejected' && ` (${listings.filter((l) => l.status === 'REJECTED').length})`}
          </Button>
        ))}
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-600">No listings found</p>
          </div>
        ) : (
          filteredListings.map((listing) => (
            <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {/* Image */}
              {listing.media && listing.media.length > 0 ? (
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={listing.media[0].url}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">No image</span>
                </div>
              )}

              {/* Content */}
              <CardContent className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900 line-clamp-2">
                    {listing.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                    {listing.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary-600">
                    {listing.price} {listing.currency}
                  </span>
                  <Badge className={getStatusBadge(listing.status)}>
                    {listing.status}
                  </Badge>
                </div>

                <div className="text-xs text-gray-500 space-y-1">
                  <p>Category: {listing.category}</p>
                  <p>Created: {new Date(listing.createdAt).toLocaleDateString()}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  {listing.status === 'PENDING' && (
                    <>
                      <Button
                        size="sm"
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() => handleApprove(listing.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 text-red-600 hover:text-red-700"
                        onClick={() => handleReject(listing.id)}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => window.open(`/listings/${listing.id}`, '_blank')}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => handleDelete(listing.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
