'use client';

import { useState, useEffect, useCallback } from 'react';
import { Listing, ListingStatus } from '@/types/listing';
import { getSupabase } from '@/lib/supabase';

export default function AdminPanel() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [filter, setFilter] = useState<ListingStatus | 'all'>('pending');
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchListings = useCallback(async () => {
    setIsLoading(true);
    try {
      let query = getSupabase()
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (filter !== 'all') {
        query = query.eq('status', filter);
      }

      const { data, error } = await query;
      if (error) throw error;
      setListings(data || []);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const updateStatus = async (id: string, status: ListingStatus) => {
    setActionLoading(id);
    try {
      const {
        data: { session },
      } = await getSupabase().auth.getSession();

      const res = await fetch('/api/admin/listings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({ id, status }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to update');
      }

      // Refresh the list
      await fetchListings();
    } catch (error) {
      console.error('Error updating listing:', error);
      alert(
        error instanceof Error ? error.message : 'Failed to update listing'
      );
    } finally {
      setActionLoading(null);
    }
  };

  const statusBadge = (status: ListingStatus) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1">
        {(['pending', 'approved', 'rejected', 'all'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition ${
              filter === tab
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Listings table */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-50 rounded-lg p-4">
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-sm">No {filter !== 'all' ? filter : ''} listings</p>
        </div>
      ) : (
        <div className="space-y-3">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm text-gray-900 truncate">
                      {listing.name}
                    </h3>
                    {statusBadge(listing.status)}
                  </div>
                  <p className="text-xs text-gray-500">{listing.address}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {listing.category} &middot;{' '}
                    {new Date(listing.created_at).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    {listing.description}
                  </p>
                  {listing.nearest_metro_station && (
                    <p className="text-xs text-blue-600 mt-1">
                      🚇 {listing.nearest_metro_station} —{' '}
                      {listing.metro_distance_km} km
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 shrink-0">
                  {listing.status !== 'approved' && (
                    <button
                      onClick={() => updateStatus(listing.id, 'approved')}
                      disabled={actionLoading === listing.id}
                      className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50 transition"
                    >
                      Approve
                    </button>
                  )}
                  {listing.status !== 'rejected' && (
                    <button
                      onClick={() => updateStatus(listing.id, 'rejected')}
                      disabled={actionLoading === listing.id}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50 transition"
                    >
                      Reject
                    </button>
                  )}
                  {listing.status !== 'pending' && (
                    <button
                      onClick={() => updateStatus(listing.id, 'pending')}
                      disabled={actionLoading === listing.id}
                      className="rounded-md bg-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50 transition"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
