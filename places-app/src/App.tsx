import { useState } from 'react';
import 'leaflet/dist/leaflet.css';
import MapAndList from './MapAndList';
import Header from './Header';
import LoginModal from './Login';
import RegisterModal from './Register';
import AddPlaceModal from './AddPlace';
import type { AuthUser } from './api';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showAddPlace, setShowAddPlace] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [placesVersion, setPlacesVersion] = useState(0);

  return (
    <>
      <Header
        appName="PlacesApp"
        appHref="#home"
        userName={user?.Name}
        onLoginClick={() => setShowLogin(true)}
        onLogoutClick={() => setUser(null)}
        onSignupClick={() => setShowRegister(true)}
        onAddPlaceClick={() => setShowAddPlace(true)}
      />
      <LoginModal
        show={showLogin}
        onHide={() => setShowLogin(false)}
        onLogin={(authenticatedUser) => {
          setUser(authenticatedUser);
          setShowLogin(false);
        }}
      />
      <RegisterModal show={showRegister} onHide={() => setShowRegister(false)} />
      <AddPlaceModal
        show={showAddPlace}
        onHide={() => setShowAddPlace(false)}
        user={user}
        onAdded={() => setPlacesVersion((version) => version + 1)}
      />
      <MapAndList refreshKey={placesVersion} />
    </>
  );
};

export default App;