// import React, { useState,  useEffect  } from 'react';
// import MapView from './components/MapView';
// import {useGeolocation} from './context/useGeolocation';
// import {io} from 'socket.io-client';

// function App() {
//   const {location, error, loading} = useGeolocation();
//   const [stations,setStations] = useState([]);
//   const [loadingStations, setLoadingStations] = useState(false);
//   const [stationError, setStationError] = useState(null);
//   const [isConnected, setIsConnected] = useState(false);
//   const [time,setTime] = useState("");
//   const [socketId, setSocketId] = useState("");


//   useEffect(() => {
//     const socket = io("http://localhost:3000");

//     socket.on("connect", () => {
//       console.log("Connected to serveer", socket.id)
//       setIsConnected(true)
//     })

//     socket.on("disconnect", () => {
//       console.log("disconnected to serveer")
//       setIsConnected(false)
//     })

//     // socket.emit("chatMessage", "Hello from client");

//     // socket.on("chatReply", (msg) => {
//     //   console.log(msg)
//     // })


//     socket.on("typing", () => {
//       console.log("Someone is typing")
//     })

//     socket.on("serverTime", (data) => {
//       setTime(data);
//       setSocketId(socket.id)      
//     })

//     return () => socket.off("serverTime");
//   }, []);

//   async function fetchStations() {
//     try {
//       setLoadingStations(true);
//       const response = await fetch ("https://api.example.com/stations");

//       if(!response.ok) {
//         throw new Error ("Failed to fetch stations")
//       }
//       const data = await response.json();
//       setStations(data)
//     }catch(error) {
//       setStationError(error.message)
//     }finally {
//       setLoadingStations(false);
//     }
//   }

//   return (
//     <div>
//       <h1>User Location</h1>
//       {loading && <p>Fetching location...</p>}
//       {error && <p style={{color: "red"}}>{error}</p>}

//       {location && (
//         <MapView
//           latitude={location.lat}
//           longitude={location.lng}
//           stations = {stations}/>
//       )}

//       <p>Status: {isConnected ? "Connected" : "Disconnected"}</p>
//       <p>Server Time : {time} {socketId}</p>
//     </div>
//   );
// }

// export default App;

import MapView from './components/MapView';
import { useState,  useEffect  } from 'react';
import {io} from 'socket.io-client';


const socket = io("http://localhost:3000", {
  reconnection : true,
  reconnectionAttempts : 5,
  reconnectionDelay : 1000
});

function App() {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    socket.on("connect",() => {
      setStatus("Connected");
      console.log("Connected", socket.id)
      socket.emit("joinVehicle","vehicle-1234")
    })

    socket.on("disconnect",() => {
      setStatus("Disconnected");
      console.log("Disconnected", socket.id)
    })

    
    socket.on("reconnect_attempt", () => {
      console.log("Reconnected")
    })


    socket.on("reconnect", () => {
      console.log("Trying to reconnect...")
    })

    socket.on('locationUpdate', (data) => {
      console.log("New Location :", data);

      setLocation(data);
    });

    return () => {
      socket.off("connect");
      socket.off("locationUpdate");
      socket.off("disconnect");
    };
  }, []);

  return (
    <div>
      <h1>Live Vehicle Tracker</h1>
      {status && location ? (
        <MapView 
          latitude={location.lat} 
          longitude={location.lng} 
        />
      ) : (
        <p style={{color: "red"}}>
        {status ? "Waiting for location..." : "Disconnected"}
        </p>
      )}
      {/* {location ? (
      <MapView 
        latitude={location.lat} 
        longitude={location.lng} 
      />
    ) : (
      <p>Waiting for location...</p>
    )} */}
      {/* {status === "Connected" ? <MapView latitude={location.lat} longitude={location.lng} /> : <p style={{color: "red"}}>Disconnected</p> } */}
      {/* <MapView latitude={location.lat} longitude={location.lng}/> */}
    </div>
  )
}

export default App;