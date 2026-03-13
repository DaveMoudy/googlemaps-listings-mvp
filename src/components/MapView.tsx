'use client';

import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
import { useState, useCallback } from 'react';
import { Listing } from '@/types/listing';

interface MapViewProps {
  listings: Listing[];
  selectedListing: Listing | null;
  onSelectListing: (listing: Listing | null) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
}

const containerStyle = {
  width: '100%',
  height: '100%',
};

const defaultCenter = { lat: 38.9072, lng: -77.0369 }; // Washington DC default

export default function MapView({
  listings,
  selectedListing,
  onSelectListing,
  center,
  zoom = 12,
}: MapViewProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // When a listing is selected externally, pan to it
  const effectiveCenter = selectedListing
    ? { lat: selectedListing.latitude, lng: selectedListing.longitude }
    : center || defaultCenter;

  // Pan map when selected listing changes
  if (map && selectedListing) {
    map.panTo({ lat: selectedListing.latitude, lng: selectedListing.longitude });
    if (map.getZoom()! < 14) {
      map.setZoom(14);
    }
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={effectiveCenter}
      zoom={zoom}
      onLoad={onLoad}
      onUnmount={onUnmount}
      onClick={() => onSelectListing(null)}
      options={{
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: true,
        zoomControl: true,
      }}
    >
      {listings.map((listing) => (
        <Marker
          key={listing.id}
          position={{ lat: listing.latitude, lng: listing.longitude }}
          title={listing.name}
          onClick={() => onSelectListing(listing)}
          animation={
            selectedListing?.id === listing.id
              ? google.maps.Animation.BOUNCE
              : undefined
          }
        />
      ))}

      {selectedListing && (
        <InfoWindow
          position={{
            lat: selectedListing.latitude,
            lng: selectedListing.longitude,
          }}
          onCloseClick={() => onSelectListing(null)}
        >
          <div className="p-1 max-w-[250px]">
            <h3 className="font-semibold text-sm text-gray-900">
              {selectedListing.name}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {selectedListing.category}
            </p>
            <p className="text-xs text-gray-700 mt-1">
              {selectedListing.address}
            </p>
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
              {selectedListing.description}
            </p>
            {selectedListing.nearest_metro_station && (
              <p className="text-xs text-blue-600 mt-1">
                🚇 {selectedListing.nearest_metro_station} —{' '}
                {selectedListing.metro_distance_km} km
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}
