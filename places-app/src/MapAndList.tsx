import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css';
import MarkerClusterGroup from 'react-leaflet-cluster';

type Place = {
  ID: number;
  Name: string;
  Latitude: number;
  Longitude: number;
  UserID: number;
};

const MapAndList = ({ refreshKey }: { refreshKey: number }) => {
  const [places, setPlaces] = useState<Place[] > ([]);
  const [clickedId, setclickedId] = useState<number | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');


  useEffect(() => {
    const getAllPlaces = async () => {
      const data = await fetch(import.meta.env.VITE_SERVER_URL + 'api/places');
      const obj = await data.json();
      setPlaces(obj);
    };
    getAllPlaces();
  }, [refreshKey]);

  const filteredPlaces = places.filter(place =>
    place.Name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className='mapAndList'>
        <div>
          <form
            className="input-group"
            role="search"
            onSubmit={event => {
              event.preventDefault();
              setSearchTerm(searchInput.trim());
              setclickedId(null);
            }}
          >
            <input
              type="search"
              className="form-control rounded"
              placeholder="Search"
              aria-label="Search"
              value={searchInput}
              onChange={event => setSearchInput(event.target.value)}
            />
            <button type="submit" className="btn btn-outline-primary">Search</button>
            <button type="submit" className="btn btn-outline-secondary" onClick={() => {
              setSearchInput('');
              setSearchTerm('');
              setclickedId(null);
            }}>
              Reset
            </button>
          </form>
          <ul className='list-group'>
            {filteredPlaces.length === 0 ? (
              <li className="list-group-item">No places found.</li>
            ) : filteredPlaces.map(p =>
              <li
                key={p.ID}
                className={clickedId === p.ID ? 'list-group-item active' : 'list-group-item'}
                onClick={() => setclickedId(p.ID)}>
                <span className='placeName'>{p.Name}</span>
                <span className='placeCoordinates'>
                  {p.Latitude.toFixed(4)}, {p.Longitude.toFixed(4)}
                </span>
              </li>
            )}
          </ul>
        </div>
        <div>
          <MapContainer className='mapContainer' center={[62.5992, 29.7701]} zoom={13} doubleClickZoom={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MarkerClusterGroup
              chunkedLoading
              maxClusterRadius={40}
              disableClusteringAtZoom={20}
              singleMarkerMode={true}
            >
              {filteredPlaces.map(p =>
                <Marker key={p.ID} position={[p.Latitude, p.Longitude]} eventHandlers={{click: () => setclickedId(p.ID)}}>
                  <Popup>
                    {p.Name}
                  </Popup>
                </Marker>
              )}
            </MarkerClusterGroup>
          </MapContainer>
        </div>
      </div>
    </>
  );
};

export default MapAndList;