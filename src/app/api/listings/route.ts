import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase';
import { geocodeAddress } from '@/lib/geocode';
import { findNearestMetro } from '@/lib/metro';

// GET /api/listings - Fetch approved listings (public)
export async function GET() {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('GET /api/listings error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/listings - Submit a new listing (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, address, description, category } = body;

    // Validate required fields
    if (!name || !address || !description || !category) {
      return NextResponse.json(
        { error: 'All fields are required: name, address, description, category' },
        { status: 400 }
      );
    }

    // Geocode the address
    const coords = await geocodeAddress(address);
    if (!coords) {
      return NextResponse.json(
        { error: 'Could not geocode the provided address. Please check and try again.' },
        { status: 400 }
      );
    }

    // Find nearest metro station
    const metro = await findNearestMetro(coords.lat, coords.lng);

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('listings')
      .insert({
        name: name.trim(),
        address: address.trim(),
        description: description.trim(),
        category,
        latitude: coords.lat,
        longitude: coords.lng,
        status: 'pending',
        metro_distance_km: metro?.distanceKm ?? null,
        nearest_metro_station: metro?.stationName ?? null,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('POST /api/listings error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
