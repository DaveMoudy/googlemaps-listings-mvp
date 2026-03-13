'use client';

import { useState, useEffect } from 'react';
import MapProvider from '@/components/MapProvider';
import MapView from '@/components/MapView';
import ListingSidebar from '@/components/ListingSidebar';
import { Listing } from '@/types/listing';

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    async function fetchListings() {
      try {
        const res = await fetch('/api/listings');
        if (res.ok) {
          const data = await res.json();
          setListings(data);
        }
      } catch (error) {
        console.error('Failed to fetch listings:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchListings();
  }, []);

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-80 lg:w-96' : 'w-0'
        } transition-all duration-300 overflow-hidden bg-white border-r border-gray-200 flex flex-col shrink-0`}
      >
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-sm">
              Listings ({listings.length})
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-400 hover:text-gray-600 lg:hidden"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <ListingSidebar
            listings={listings}
            selectedListing={selectedListing}
            onSelectListing={setSelectedListing}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="absolute top-3 left-3 z-10 bg-white rounded-lg shadow-md p-2 hover:bg-gray-50 transition"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
        <MapProvider>
          <MapView
            listings={listings}
            selectedListing={selectedListing}
            onSelectListing={setSelectedListing}
          />
        </MapProvider>
      </div>
    </div>
  );
}
