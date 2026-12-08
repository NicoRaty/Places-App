import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Dropdown from 'react-bootstrap/Dropdown';
import Navbar from 'react-bootstrap/Navbar';
import logo from './assets/MostBeautifulLogo.png';

export interface HeaderProps {
  appName?: string;
  appHref?: string;
  userName?: string;
  onLoginClick?: () => void;
  onLogoutClick?: () => void;
  onSignupClick?: () => void;
  onAddPlaceClick?: () => void;
}

export default function Header({
  appName = 'PlacesApp',
  appHref = '#home',
  userName,
  onLoginClick,
  onLogoutClick,
  onSignupClick,
  onAddPlaceClick,
}: HeaderProps) {
  return (
    <Navbar expand="lg" bg="body-tertiary" sticky="top" className="border-bottom">
      <img src={logo} alt="PlacesApp logo" className="headerLogo" />
      <Container>
        <Navbar.Brand href={appHref}>{appName}</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" />

        <Navbar.Collapse id="main-navbar-nav" className="justify-content-end">
          <div className="d-flex gap-1 mt-2 mt-lg-0">
            <Button
              variant="outline-secondary"
              size="lg"
              type="button"
              onClick={onAddPlaceClick}
            >
              Add Place
            </Button>
            {userName ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="outline-secondary" size="lg">
                  {userName}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={onLogoutClick}>Log out</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Button
                  variant="outline-secondary"
                  size="lg"
                  type="button"
                  onClick={onLoginClick}
                >
                  Log in
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  type="button"
                  onClick={onSignupClick}
                >
                  Sign up
                </Button>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}