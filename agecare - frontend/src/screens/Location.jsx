// import React, { useState } from 'react';
// import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
// import axios from 'axios';

// const LocationViewer = () => {
//   const [address, setAddress] = useState('');
//   const [coordinates, setCoordinates] = useState(null);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     try {
//       const response = await axios.post('http://localhost:5000/api/get-coordinates', { address });
//       console.log('Coordinates received:', response.data);
//       setCoordinates(response.data);
//     } catch (error) {
//       console.error('Error fetching coordinates:', error);
//       setError('Address not found or an error occurred.');
//     }
//   };
  

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={address}
//           onChange={(e) => setAddress(e.target.value)}
//           placeholder="Enter an address"
//           required
//         />
//         <button type="submit">Find Location</button>
//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}

//       {coordinates && (
//         <LoadScript googleMapsApiKey="AIzaSyCqsuD5JqZdjUKJM3nfHkAT9vUprLXsnKs">
//           <GoogleMap
//             mapContainerStyle={{ width: '100%', height: '400px' }}
//             center={coordinates}
//             zoom={15}
//           >
//             <Marker position={coordinates} />
//           </GoogleMap>
//         </LoadScript>
//       )}
//     </div>
//   );
// };

// export default LocationViewer;
