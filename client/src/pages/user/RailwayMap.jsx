import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../../styles/RailwayMap.css";

const indiaCenter = [22.9734, 78.6569];

// Railway Marker
const trainIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

// Change Map Position
function ChangeMapView({ center }) {

  const map = useMap();

  useEffect(() => {

    map.setView(center, 10);

  }, [center, map]);

  return null;

}

function RailwayMap() {

  const [userLocation, setUserLocation] = useState(indiaCenter);

  useEffect(() => {

    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setUserLocation([
          position.coords.latitude,
          position.coords.longitude
        ]);

      },

      () => {

        console.log("Location Permission Denied");

      }

    );

  }, []);

  return (

    <div className="railway-map-page">

      <div className="map-header">

        <h1>🚆 Railway Network Map</h1>

        <p>
          Track trains and explore railway routes across India.
        </p>

      </div>

      <div className="map-card">

        <MapContainer
          center={indiaCenter}
          zoom={5}
          scrollWheelZoom={true}
          className="railway-map"
        >

          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ChangeMapView center={userLocation} />

          {/* User Location */}

          <Marker
            position={userLocation}
            icon={trainIcon}
          >

            <Popup>

              📍 Your Current Location

            </Popup>

          </Marker>

          {/* Delhi */}

          <Marker
            position={[28.6139, 77.2090]}
            icon={trainIcon}
          >

            <Popup>

              🚆 New Delhi Station

            </Popup>

          </Marker>

          {/* Lucknow */}

          <Marker
            position={[26.8467, 80.9462]}
            icon={trainIcon}
          >

            <Popup>

              🚆 Lucknow Station

            </Popup>

          </Marker>

          {/* Mumbai */}

          <Marker
            position={[19.0760, 72.8777]}
            icon={trainIcon}
          >

            <Popup>

              🚆 Mumbai Station

            </Popup>

          </Marker>

          {/* Kolkata */}

          <Marker
            position={[22.5726, 88.3639]}
            icon={trainIcon}
          >

            <Popup>

              🚆 Kolkata Station

            </Popup>

          </Marker>

        </MapContainer>

      </div>

    </div>

  );

}

export default RailwayMap;