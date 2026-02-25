import react, {useEffect, useState} from 'react';
import { useGeolocation } from '../context/useGeolocation';

function LocationTracker() {
  const {location, error,loading} = useGeolocation();

//   const [location, setLocation] = useState(null);
//   const [error,setError] = useState(null);

//   useEffect(() => {
//     if(!navigator.geolocation) {
//       setError("Geolocation is not supported");
//       return ;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setLocation ({
//           latitude : position.coords.latitude,
//           longitude : position.coords.longitude,
//         })
//       },
//       (error) => {
//         setError(error.message);
//       }
//     );
// }, []);

  return (
    <div>
      <h2>My Location</h2>
      {loading && <p>Loading...</p>}
      {error &&<p>{error}</p>}

      {location && (
        <div>
          <p>Latitude :{location.latitude}</p>
          <p>Longitude :{location.longitude}</p>
        </div>
      )}
    </div>
  );
}

export default LocationTracker;