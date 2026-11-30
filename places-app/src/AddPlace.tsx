import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

interface AddPlaceModalProps {
  show: boolean;
  onHide: () => void;
}

async function AddPlace(placeName: string, latitude: number, longitude: number) {
  const response = await fetch(import.meta.env.VITE_SERVER_API + '/places', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name: placeName, latitude, longitude })
  });
  return response.json();
}

async function handleAddPlaceCLick() {

  const placeNameInput = document.getElementById('Placename') as HTMLInputElement;
  const latitudeInput = document.getElementById('Placelatitude') as HTMLInputElement;
  const longitudeInput = document.getElementById('Placelongitude') as HTMLInputElement;

  await AddPlace(placeNameInput.value, parseFloat(latitudeInput.value), parseFloat(longitudeInput.value));
}



function AddPlaceModal({ show, onHide }: AddPlaceModalProps) {
  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add Place</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="Placename">
            <Form.Label>Place Name</Form.Label>
            <Form.Control type="text" autoComplete="Place name" autoFocus />
          </Form.Group>
          <Form.Group controlId="Placelatitude">
            <Form.Label>Latitude</Form.Label>
            <Form.Control type="text" autoComplete="Latitude" />
          </Form.Group>
          <Form.Group controlId="Placelongitude">
            <Form.Label>Longitude</Form.Label>
            <Form.Control type="text" autoComplete="Longitude" />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" onClick={() => {handleAddPlaceCLick(); onHide();}}>
          Add Place
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AddPlaceModal;