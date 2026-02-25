import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import L from "leaflet";
// import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import ChangeView from './ChangeView';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const stationIcon = new L.Icon({
  iconUrl : "https://cdn-icons-png.flaticon.com/512/2972/2972185.png",
  iconSize : [35,35],
  iconAnchor : [17,35]
})

function MapView({latitude, longitude}) {
  const userPosition = [latitude,  longitude];
  
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <MapContainer
        center={userPosition}
        zoom={13}
        scrollWheelZoom={true}
        style={{height: "100%", width : "100%"}}>
          <TileLayer
            attribution = '&copy; OpenStreetMap Contributors'
            url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
          />

          <Marker position={userPosition}>
            <Popup>You are Here!</Popup>
          </Marker>

        <ChangeView center={userPosition}/>
      </MapContainer>
    </div>
  );
}

export default MapView;