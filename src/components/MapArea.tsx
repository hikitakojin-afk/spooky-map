import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import type { Location, Category } from '../data/locations';

// Fix Leaflet container size issues on initial render
const MapResizer = () => {
    const map = import('react-leaflet').then(m => m.useMap());
    React.useEffect(() => {
        map.then(m => {
            setTimeout(() => {
                m.invalidateSize();
            }, 100);
        });
    }, [map]);
    return null;
};

interface MapAreaProps {
    locations: Location[];
    isAddMode?: boolean;
    onMapClick?: (lat: number, lng: number) => void;
}

const MapEvents = ({ onMapClick, isAddMode }: { onMapClick?: (lat: number, lng: number) => void, isAddMode?: boolean }) => {
    useMapEvents({
        click(e) {
            if (isAddMode && onMapClick) {
                onMapClick(e.latlng.lat, e.latlng.lng);
            }
        }
    });
    return null;
};

const categoryColors: Record<Category, string> = {
    'stigmatized': '#c62828', // Red
    'paranormal': '#6a1b9a', // Purple
    'ruins': '#2e7d32', // Green
    'haunted-house': '#fbc02d', // Yellow
    'urban-legend': '#1565c0', // Blue
};

const categoryLabels: Record<Category, string> = {
    'stigmatized': '事故物件・いわくつき',
    'paranormal': '心霊現象・霊障',
    'ruins': '廃墟',
    'haunted-house': 'お化け屋敷・洋館',
    'urban-legend': '都市伝説',
};

const createCustomIcon = (category: Category, intensity: number) => {
    const color = categoryColors[category];
    return L.divIcon({
        className: 'custom-marker-wrapper',
        html: `<div class="custom-marker intensity-${intensity}" style="background-color: ${color}; width: 24px; height: 24px; opacity: 0.9; pointer-events: none;"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
    });
};

const MapArea: React.FC<MapAreaProps> = ({ locations, isAddMode, onMapClick }) => {
    // Center map on Japan
    const defaultCenter: [number, number] = [36.2048, 138.2529];
    const defaultZoom = 6;

    return (
        <MapContainer
            center={defaultCenter}
            zoom={defaultZoom}
            style={{ height: '100%', width: '100%', cursor: isAddMode ? 'crosshair' : 'grab' }}
            zoomControl={false}
            // @ts-ignore - tap is a valid Leaflet option to fix mobile click issues
            tap={false}
        >
            <MapResizer />
            <MapEvents onMapClick={onMapClick} isAddMode={isAddMode} />
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            {locations.map(location => (
                <Marker
                    key={location.id}
                    position={[location.lat, location.lng]}
                    icon={createCustomIcon(location.category, location.intensity)}
                >
                    <Popup closeButton={true}>
                        <div className="popup-content">
                            <div className="popup-category" style={{ color: categoryColors[location.category], border: `1px solid ${categoryColors[location.category]}` }}>
                                {categoryLabels[location.category]}
                            </div>
                            <h3 className="popup-title">{location.name}</h3>
                            <p className="popup-desc">{location.description}</p>
                            {location.sourceUrl && (
                                <a
                                    href={location.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="popup-source"
                                >
                                    情報元: {location.sourceName || 'リンク'} ↗
                                </a>
                            )}
                            <a
                                href={`https://x.com/intent/tweet?text=${encodeURIComponent(`恐怖度${location.intensity}の心霊スポット「${location.name}」を発見しました... #怪現彷徨 #心霊スポット`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="popup-share-x"
                            >
                                𝕏 で共有
                            </a>
                            <div className="popup-intensity">
                                <span>危険度: </span>
                                {[...Array(5)].map((_, i) => (
                                    <span
                                        key={i}
                                        className="intensity-icon"
                                        style={{
                                            color: i < location.intensity ? categoryColors[location.category] : '#444',
                                            opacity: i < location.intensity ? 1 : 0.3
                                        }}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))
            }
        </MapContainer >
    );
};

export default MapArea;
