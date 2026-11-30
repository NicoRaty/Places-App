import { useState } from 'react';
import 'leaflet/dist/leaflet.css';
import MapAndList from './MapAndList';
import Header from './Header';
import LoginModal from './Login';
import RegisterModal from './Register';
import AddPlaceModal from './AddPlace';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showAddPlace, setShowAddPlace] = useState(false);
  return (
    <>
      <Header appName="PlacesApp" appHref="#home" onLoginClick={() => setShowLogin(true)} onSignupClick={() => setShowRegister(true)} onAddPlaceClick={() => setShowAddPlace(true)} />
      <LoginModal show={showLogin} onHide={() => setShowLogin(false)} />
      <RegisterModal show={showRegister} onHide={() => setShowRegister(false)} />
      <AddPlaceModal show={showAddPlace} onHide={() => setShowAddPlace(false)} />
      <MapAndList />
    </>
  );
};

export default App;