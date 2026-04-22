import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

export interface RouteStop {
  id: number;
  name: string;
  type: 'depot' | 'stop';
  lat: number;
  lng: number;
  status: 'completed' | 'active' | 'pending';
  address: string;
}

interface RouteMapProps {
  stops: RouteStop[];
  expanded: boolean;
  showStops?: boolean; // when false → only driver location marker, no polylines/stop pins
}

// Depot icon
const depotIcon = L.divIcon({
  className: '',
  html: `<div style="
    width:30px;height:30px;
    background:#1A2340;
    border:3px solid white;
    border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    box-shadow:0 2px 8px rgba(0,0,0,0.35);
    font-size:11px;font-weight:900;color:white;
  ">D</div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

const makeStopIcon = (stop: RouteStop, index: number) => {
  const bg =
    stop.status === 'completed' ? '#0F9D58' :
    stop.status === 'active'    ? '#1A73E8' :
                                  '#9CA3AF';
  const border = stop.status === 'active' ? '3px solid #fff' : '2px solid white';
  const size = stop.status === 'active' ? 28 : 24;
  const anchor = size / 2;
  return L.divIcon({
    className: '',
    html: `<div style="
      width:${size}px;height:${size}px;
      background:${bg};
      border:${border};
      border-radius:50%;
      display:flex;align-items:center;justify-content:center;
      box-shadow:0 2px 8px rgba(0,0,0,0.3);
      font-size:10px;font-weight:900;color:white;
    ">${index}</div>`,
    iconSize: [size, size],
    iconAnchor: [anchor, anchor],
  });
};

// Driver location marker (shown when route not started)
const driverIcon = L.divIcon({
  className: '',
  html: `<div style="position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;">
    <div style="position:absolute;width:44px;height:44px;border-radius:50%;background:rgba(37,99,235,0.18);animation:pulse 1.8s infinite;"></div>
    <div style="position:absolute;width:30px;height:30px;border-radius:50%;background:rgba(37,99,235,0.28);animation:pulse 1.8s 0.4s infinite;"></div>
    <div style="position:relative;width:18px;height:18px;background:#2563EB;border:3px solid white;border-radius:50%;box-shadow:0 2px 10px rgba(37,99,235,0.6);z-index:2;"></div>
    <style>@keyframes pulse{0%{transform:scale(0.8);opacity:0.9}70%{transform:scale(1.6);opacity:0}100%{transform:scale(1.6);opacity:0}}</style>
  </div>`,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
});

export const RouteMap = ({ stops, expanded, showStops = true }: RouteMapProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: false,
      dragging: expanded,
      scrollWheelZoom: false,
      doubleClickZoom: expanded,
      touchZoom: expanded,
    });

    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
    }).addTo(map);

    if (!showStops) {
      // Route NOT started — show only driver location (depot position)
      const driver = stops[0];
      const driverLat = driver ? driver.lat : 28.6961;
      const driverLng = driver ? driver.lng : 77.1375;
      L.marker([driverLat, driverLng], { icon: driverIcon }).addTo(map);
      map.setView([driverLat, driverLng], 15);
    } else {
      // Route started — full route with polylines + stop markers
      const latlngs = stops.map(s => [s.lat, s.lng] as [number, number]);
      L.polyline(latlngs, { color: '#E53935', weight: 3.5, opacity: 0.9, lineJoin: 'round' }).addTo(map);

      const completedStops = stops.filter(s => s.status === 'completed' || s.type === 'depot');
      if (completedStops.length >= 2) {
        L.polyline(
          completedStops.map(s => [s.lat, s.lng] as [number, number]),
          { color: '#0F9D58', weight: 3.5, opacity: 0.9, lineJoin: 'round' }
        ).addTo(map);
      }

      stops.forEach((stop, i) => {
        const icon = stop.type === 'depot' ? depotIcon : makeStopIcon(stop, i);
        const marker = L.marker([stop.lat, stop.lng], { icon }).addTo(map);
        marker.bindPopup(
          `<div style="font-size:12px;font-weight:700;color:#1A2340">${stop.name}</div>
           <div style="font-size:11px;color:#6B7280;margin-top:2px">${stop.address}</div>`,
          { maxWidth: 180, closeButton: false }
        );
      });

      const bounds = L.latLngBounds(latlngs);
      map.fitBounds(bounds, { padding: [24, 24] });
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [expanded, showStops]);

  useEffect(() => {
    if (mapRef.current) {
      setTimeout(() => mapRef.current?.invalidateSize(), 100);
    }
  }, [expanded]);

  return (
    <div
      ref={containerRef}
      style={{ position: 'absolute', inset: 0 }}
    />
  );
};