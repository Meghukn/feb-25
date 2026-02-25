import {useState, useEffect} from 'react';
export function useGeolocation(){
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    if(!navigator.geolocation) {
      setError("Geolocation Not supported");
      setLoading(false);
      return;
    }

    const watcher = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng : position.coords.longitude
        });
        setLoading(false);
      },
      (err) => {
        if(err.code ===1){
          setError("Location Access denied.Please enable permissions.");
        }else if(err.code === 2) {
          setError("Location Unavailable");
        }else if (err.code === 3) {
          setError("location Request timed out");
        } else {
          setError("unknown Error occured");
        }

        setLoading(false);
      }
    );
    return () => {
      navigator.geolocation.clearWatch(watcher)
    }
  }, []);
  return {location, error, loading};
}