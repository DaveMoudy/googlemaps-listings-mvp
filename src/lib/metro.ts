/**
 * Find the nearest metro/transit station using Google Places API (Nearby Search).
 * Returns distance in km and station name, or null if not found.
 */
export async function findNearestMetro(
  lat: number,
  lng: number
): Promise<{ distanceKm: number; stationName: string } | null> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    console.error('GOOGLE_MAPS_API_KEY is not set');
    return null;
  }

  // Search for transit stations within 50km radius
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&rankby=distance&type=subway_station|transit_station|train_station&key=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.status === 'OK' && data.results.length > 0) {
      const station = data.results[0];
      const stationLat = station.geometry.location.lat;
      const stationLng = station.geometry.location.lng;

      const distanceKm = haversineDistance(lat, lng, stationLat, stationLng);

      return {
        distanceKm: Math.round(distanceKm * 100) / 100,
        stationName: station.name,
      };
    }

    // No stations found — not an error, just no nearby transit
    return null;
  } catch (error) {
    console.error('Metro search error:', error);
    return null;
  }
}

/**
 * Calculate distance between two coordinates using the Haversine formula.
 * Returns distance in kilometers.
 */
function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}
