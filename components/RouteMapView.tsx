'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Layers, Compass, ZoomIn, ZoomOut } from 'lucide-react';
import { Stopover } from '@/lib/busData';

interface RouteMapViewProps {
  fromCity: string;
  toCity: string;
  fromTerminal: string;
  toTerminal: string;
  stops: Stopover[];
  routePath: Array<{ name: string; lat: number; lng: number }>;
  routeNumber: string;
  highway?: boolean;
  isReturnWay?: boolean;
}

// Fallback coordinates for major Sri Lanka cities
const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Colombo: { lat: 6.9271, lng: 79.8612 },
  Kandy: { lat: 7.2906, lng: 80.6337 },
  Galle: { lat: 6.0535, lng: 80.221 },
  Matara: { lat: 5.9496, lng: 80.5353 },
  Jaffna: { lat: 9.6615, lng: 80.0255 },
  Trincomalee: { lat: 8.5874, lng: 81.2152 },
  Badulla: { lat: 6.9934, lng: 81.055 },
  'Nuwara Eliya': { lat: 6.9497, lng: 80.7891 },
  Anuradhapura: { lat: 8.3114, lng: 80.4037 },
  Kurunegala: { lat: 7.4863, lng: 80.3623 },
  Negombo: { lat: 7.2083, lng: 79.8358 },
  Dambulla: { lat: 7.8731, lng: 80.7718 },
  Polonnaruwa: { lat: 7.9403, lng: 81.0188 },
  Hambantota: { lat: 6.1241, lng: 81.1185 },
  Puttalam: { lat: 8.0362, lng: 79.8283 },
  Ratnapura: { lat: 6.6828, lng: 80.3992 },
  Batticaloa: { lat: 7.717, lng: 81.7 },
  Dodangoda: { lat: 6.5412, lng: 80.0125 },
  Kurundugaha: { lat: 6.2789, lng: 80.1254 },
  Godagama: { lat: 5.965, lng: 80.502 },
  Kiribathgoda: { lat: 6.9811, lng: 79.9292 },
  Nittambuwa: { lat: 7.1439, lng: 80.0986 },
  Warakapola: { lat: 7.2251, lng: 80.1982 },
  Kegalle: { lat: 7.2514, lng: 80.3462 },
  Mawanella: { lat: 7.2522, lng: 80.4489 },
  Vavuniya: { lat: 8.7514, lng: 80.4971 },
  Kilinochchi: { lat: 9.3803, lng: 80.3983 },
  Avissawella: { lat: 6.9531, lng: 80.2034 },
  Ginigathena: { lat: 6.9854, lng: 80.4821 },
  Hatton: { lat: 6.8916, lng: 80.5975 },
  'Nanu Oya': { lat: 6.9298, lng: 80.7428 },
};

export default function RouteMapView({
  fromCity,
  toCity,
  fromTerminal,
  toTerminal,
  stops,
  routePath,
  routeNumber,
  highway,
  isReturnWay = false,
}: RouteMapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Reverse orientation if Return Way
  const displayOriginCity = isReturnWay ? toCity : fromCity;
  const displayDestCity = isReturnWay ? fromCity : toCity;
  const displayOriginTerminal = isReturnWay ? toTerminal : fromTerminal;
  const displayDestTerminal = isReturnWay ? fromTerminal : toTerminal;

  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    let isSubscribed = true;

    // Derive points list inside effect
    let points: Array<{ name: string; lat: number; lng: number; time?: string; isTerminal?: boolean }> = [];
    if (routePath && routePath.length > 0) {
      points = routePath.map((p) => ({
        name: p.name,
        lat: p.lat,
        lng: p.lng,
      }));
    } else if (stops && stops.length > 0) {
      points = stops.map((s) => {
        const c = CITY_COORDS[s.city] || {
          lat: 6.9271 + (Math.random() - 0.5) * 0.5,
          lng: 79.8612 + (Math.random() - 0.5) * 0.5,
        };
        return {
          name: s.stopName || s.city,
          lat: c.lat,
          lng: c.lng,
          time: s.time,
        };
      });
    } else {
      const orig = CITY_COORDS[fromCity] || CITY_COORDS['Colombo'];
      const dest = CITY_COORDS[toCity] || CITY_COORDS['Kandy'];
      points = [
        { name: fromTerminal || fromCity, lat: orig.lat, lng: orig.lng, isTerminal: true },
        { name: toTerminal || toCity, lat: dest.lat, lng: dest.lng, isTerminal: true },
      ];
    }

    if (isReturnWay) {
      points = [...points].reverse();
    }

    // Dynamically import Leaflet
    import('leaflet').then((L) => {
      if (!isSubscribed || !mapContainerRef.current) return;

      // Clear existing map instance if re-initializing
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      if (points.length === 0) return;

      const firstPt = points[0];

      // Initialize map instance
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: true,
      }).setView([firstPt.lat, firstPt.lng], 9);

      mapInstanceRef.current = map;

      // Dark theme map tiles (CartoDB Dark Matter)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      // Custom markers
      const originIcon = L.divIcon({
        className: 'custom-leaflet-marker-origin',
        html: `
          <div style="background-color: #10b981; width: 28px; height: 28px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 0 12px rgba(16, 185, 129, 0.8); display: flex; align-items: center; justify-content: center; color: white; font-weight: 900; font-size: 11px;">
            A
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const destIcon = L.divIcon({
        className: 'custom-leaflet-marker-dest',
        html: `
          <div style="background-color: #f59e0b; width: 28px; height: 28px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 0 12px rgba(245, 158, 11, 0.8); display: flex; align-items: center; justify-content: center; color: white; font-weight: 900; font-size: 11px;">
            B
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const stopIcon = L.divIcon({
        className: 'custom-leaflet-marker-stop',
        html: `
          <div style="background-color: #0284c7; width: 18px; height: 18px; border-radius: 50%; border: 2px solid #ffffff; box-shadow: 0 0 8px rgba(2, 132, 199, 0.6);">
          </div>
        `,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      const latLngs: L.LatLngExpression[] = [];

      points.forEach((pt, idx) => {
        const isStart = idx === 0;
        const isEnd = idx === points.length - 1;
        const icon = isStart ? originIcon : isEnd ? destIcon : stopIcon;

        latLngs.push([pt.lat, pt.lng]);

        const popupText = `
          <div style="font-family: sans-serif; padding: 4px; color: #0f172a;">
            <strong style="font-size: 13px; color: #0369a1;">${pt.name}</strong>
            <br />
            <span style="font-size: 11px; color: #475569;">
              ${isStart ? 'Departure Terminal' : isEnd ? 'Arrival Destination' : 'En-route Stop'}
              ${pt.time ? ` • ${pt.time}` : ''}
            </span>
          </div>
        `;

        L.marker([pt.lat, pt.lng], { icon })
          .addTo(map)
          .bindPopup(popupText);
      });

      // Draw initial fallback Polyline while fetching real road path
      let fallbackPolyline = L.polyline(latLngs, {
        color: highway ? '#38bdf8' : '#10b981',
        weight: 5,
        opacity: 0.85,
        lineCap: 'round',
        lineJoin: 'round',
        dashArray: highway ? undefined : '6, 6',
      }).addTo(map);

      let roadCasingPolyline: any = null;
      let activeRoadPolyline: any = null;

      // Fit map bounds smoothly
      const bounds = L.latLngBounds(latLngs);
      map.fitBounds(bounds, { padding: [45, 45] });

      // Invalidate size after DOM mount and container layout stabilizes
      const invalidateMapSize = () => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      };

      invalidateMapSize();
      const t1 = setTimeout(invalidateMapSize, 150);
      const t2 = setTimeout(invalidateMapSize, 400);

      // Resize observer to ensure tiles always render cleanly when container resizes
      let resizeObserver: ResizeObserver | null = null;
      if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
        resizeObserver = new ResizeObserver(() => {
          invalidateMapSize();
        });
        resizeObserver.observe(mapContainerRef.current);
      }

      // Fetch actual real driving road geometry from Open Source Routing Machine (OSRM)
      if (points.length >= 2) {
        const waypointsParam = points.map((p) => `${p.lng},${p.lat}`).join(';');
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${waypointsParam}?overview=full&geometries=geojson`;

        fetch(osrmUrl)
          .then((res) => res.json())
          .then((data) => {
            if (!isSubscribed || !mapInstanceRef.current) return;

            if (data.code === 'Ok' && data.routes && data.routes[0]?.geometry?.coordinates) {
              const roadCoordinates: Array<[number, number]> = data.routes[0].geometry.coordinates.map(
                (coord: [number, number]) => [coord[1], coord[0]]
              );

              if (roadCoordinates.length > 0) {
                // Remove initial fallback direct line
                if (fallbackPolyline) {
                  map.removeLayer(fallbackPolyline);
                }

                // Outer dark casing border for high contrast on map
                roadCasingPolyline = L.polyline(roadCoordinates, {
                  color: '#0f172a',
                  weight: 8,
                  opacity: 0.9,
                  lineCap: 'round',
                  lineJoin: 'round',
                }).addTo(map);

                // Inner vibrant driving route path
                activeRoadPolyline = L.polyline(roadCoordinates, {
                  color: highway ? '#38bdf8' : '#10b981',
                  weight: 5,
                  opacity: 0.95,
                  lineCap: 'round',
                  lineJoin: 'round',
                }).addTo(map);

                const roadBounds = L.latLngBounds(roadCoordinates);
                map.fitBounds(roadBounds, { padding: [45, 45] });
                invalidateMapSize();
              }
            }
          })
          .catch((err) => {
            console.warn('OSRM road route fetch fallback:', err);
          });
      }

      setMapLoaded(true);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        if (resizeObserver) {
          resizeObserver.disconnect();
        }
      };
    });

    return () => {
      isSubscribed = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [fromCity, toCity, fromTerminal, toTerminal, stops, routePath, isReturnWay, highway]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  };

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
      {/* Top Floating Control Badges */}
      <div className="absolute top-3 left-3 z-[400] flex flex-wrap items-center gap-2">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs font-bold text-white shadow-lg flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span>Real Road Alignment</span>
        </div>

        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-200 shadow-lg flex items-center gap-1.5">
          <span className="text-emerald-400">{stops.length || routePath.length || 2} stops</span>
        </div>

        {highway && (
          <div className="bg-amber-500/20 backdrop-blur-md border border-amber-500/40 rounded-xl px-3 py-1.5 text-xs font-bold text-amber-300 shadow-lg flex items-center gap-1">
            <span>Via Expressways</span>
          </div>
        )}
      </div>

      {/* Top Right Zoom Controls */}
      <div className="absolute top-3 right-3 z-[400] flex flex-col gap-1">
        <button
          onClick={handleZoomIn}
          className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-lg transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-lg transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>

      {/* Map Canvas Element */}
      <div
        ref={mapContainerRef}
        className="w-full h-[320px] sm:h-[400px] z-10"
        style={{ minHeight: '320px' }}
      />

      {/* Bottom Route Origin → Destination Title Banner */}
      <div className="bg-slate-900 border-t border-slate-800 py-2.5 px-4 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-bold text-white tracking-wide uppercase truncate">
          <span className="text-emerald-400">{displayOriginCity}</span>
          <span className="text-slate-500">→</span>
          <span className="text-sky-400">{displayDestCity}</span>
        </div>

        <div className="text-[11px] font-mono font-bold text-slate-400 shrink-0">
          Route {routeNumber}
        </div>
      </div>
    </div>
  );
}
