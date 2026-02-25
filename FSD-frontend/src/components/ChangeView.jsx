import {useMap} from 'react-leaflet';
import {useEffect} from 'react';

function ChangeView({center}) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom());

  }, [center])

  return null
}

export default ChangeView;