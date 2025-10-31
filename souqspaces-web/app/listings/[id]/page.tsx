'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Heart, Share2, MapPin, Phone, Mail, MessageCircle, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { Listing } from '@/types';

export default function ListingDetailPage() {
  const params = useParams();
  const listingId = params.id as string;

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    fetchListing();
  }, [listingId]);

  const fetchListing = async () => {
    try {
      const response = await api.get(`/listings/${listingId}`);
      setListing(response.data);
    } catch (error) {
      console.error('Failed to fetch listing:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextImage = () => {
    if (listing?.media) {
      setCurrentImageIndex((prev) =>
        prev === listing.media.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (listing?.media) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? listing.media.length - 1 : prev - 1
      );
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      real_estate: 'bg-blue-100 text-blue-800',
      vehicles: 'bg-green-100 text-green-800',
      services: 'bg-purple-100 text-purple-800',
      jobs: 'bg-orange-100 text-orange-800',
      electronics: 'bg-yellow-100 text-yellow-800',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Listing not found</h1>
          <p className="text-gray-600 mb-4">The listing you're looking for doesn't exist.</p>
          <Link href="/listings">
            <Button>Browse Other Listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link href="/" className="text-primary-600 hover:text-primary-700">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/listings" className="text-primary-600 hover:text-primary-700">Listings</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{listing.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
                  {listing.media && listing.media.length > 0 ? (
                    <>
                      <img
                        src={listing.media[currentImageIndex].url}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />

                      {/* Navigation Arrows */}
                      {listing.media.length > 1 && (
                        <>
                          <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                          >
                            <ChevronLeft className="w-5 h-5 text-gray-700" />
                          </button>
                          <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                          >
                            <ChevronRight className="w-5 h-5 text-gray-700" />
                          </button>
                        </>
                      )}

                      {/* Image Counter */}
                      {listing.media.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                          {currentImageIndex + 1} / {listing.media.length}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex space-x-2">
                        <button
                          onClick={() => setIsFavorited(!isFavorited)}
                          className={`p-2 rounded-full shadow-lg transition-colors ${
                            isFavorited
                              ? 'bg-red-500 text-white'
                              : 'bg-white/80 text-gray-700 hover:bg-white'
                          }`}
                        >
                          <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 bg-white/80 text-gray-700 hover:bg-white rounded-full shadow-lg transition-colors">
                          <Share2 className="w-5 h-5" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-gray-400 text-center">
                        <div className="w-16 h-16 mx-auto mb-2 opacity-50">📷</div>
                        <p>No images available</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Thumbnail Gallery */}
                {listing.media && listing.media.length > 1 && (
                  <div className="flex space-x-2 p-4 overflow-x-auto">
                    {listing.media.map((media, index) => (
                      <button
                        key={media.id}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentImageIndex
                            ? 'border-primary-500'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={media.url}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Listing Details */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{listing.title}</h1>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>Muscat, Oman</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>42 views</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary-600 mb-1">
                      {listing.price} {listing.currency}
                    </div>
                    <Badge className={getCategoryColor(listing.category)}>
                      {listing.category.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>

                <div className="prose prose-gray max-w-none">
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {listing.description || 'No description provided.'}
                  </p>
                </div>

                {/* Additional Details */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Listed</span>
                    <p className="text-sm text-gray-900">
                      {new Date(listing.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Last Updated</span>
                    <p className="text-sm text-gray-900">
                      {new Date(listing.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact Seller</h3>

                <div className="space-y-3">
                  <Button className="w-full flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </Button>

                  <Button variant="outline" className="w-full flex items-center justify-center space-x-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Message</span>
                  </Button>

                  <Button variant="outline" className="w-full flex items-center justify-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Email Seller</span>
                  </Button>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold">
                        {listing.user.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Seller</p>
                      <p className="text-sm text-gray-600">{listing.user.email}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Safety Tips</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Meet in public places for exchanges</li>
                  <li>• Never share personal information</li>
                  <li>• Use secure payment methods</li>
                  <li>• Report suspicious activity</li>
                </ul>
              </CardContent>
            </Card>

            {/* Report Listing */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Report This Listing</h3>
                <p className="text-sm text-gray-600 mb-4">
                  If you find this listing inappropriate or suspicious, please report it.
                </p>
                <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                  Report Listing
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
