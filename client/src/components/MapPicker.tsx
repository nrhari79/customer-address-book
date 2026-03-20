import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapPickerProps {
  lat?: number;
  lng?: number;
  onChange: (lat: number, lng: number) => void;
  readonly?: boolean;
}

function ClickHandler({ onChange, readonly }: { onChange: (lat: number, lng: number) => void; readonly?: boolean }) {
  useMapEvents({
    click(e) {
      if (!readonly) onChange(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
}

const MapPicker: React.FC<MapPickerProps> = ({ lat, lng, onChange, readonly }) => {
  const defaultCenter: [number, number] = lat && lng ? [lat, lng] : [10.7905, 78.7047]; // Trichy default

  return (
    <div style={{ height: '280px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
      <MapContainer center={defaultCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onChange={onChange} readonly={readonly} />
        {lat && lng && (
          <>
            <Marker position={[lat, lng]} />
            <RecenterMap lat={lat} lng={lng} />
          </>
        )}
      </MapContainer>
      {!readonly && (
        <p style={{ fontSize: '12px', color: '#64748b', margin: '6px 0 0', textAlign: 'center' }}>
          📍 Click on the map to pin location
        </p>
      )}
    </div>
  );
};

export default MapPicker;
