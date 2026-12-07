import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { useState, type FormEvent } from 'react';
import { apiUrl, readApiResponse, type AuthUser } from './api';

interface AddPlaceModalProps {
  show: boolean;
  onHide: () => void;
  user: AuthUser | null;
  onAdded: () => void;
}

interface PlaceInput {
  Name: string;
  UserID: number;
  Latitude: number;
  Longitude: number;
}

async function addPlace(place: PlaceInput, token: string): Promise<void> {
  const response = await fetch(apiUrl('places'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(place),
  });
  await readApiResponse<unknown>(response, 'Failed to add place');
}

function AddPlaceModal({ show, onHide, user, onAdded }: AddPlaceModalProps) {
  const [name, setName] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) {
      setError('Please log in before adding a place.');
      return;
    }

    if (!name.trim()) {
      setError('Place name is required.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await addPlace({
        Name: name.trim(),
        UserID: user.ID,
        Latitude: Number(latitude),
        Longitude: Number(longitude),
      }, user.Token);
      setName('');
      setLatitude('');
      setLongitude('');
      onAdded();
      onHide();
    } catch (addError) {
      setError(addError instanceof Error ? addError.message : 'Failed to add place');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add Place</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form id="add-place-form" onSubmit={handleSubmit}>
          {!user && <Alert variant="warning">Please log in before adding a place.</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          <Form.Group className="mb-3" controlId="Placename">
            <Form.Label>Place Name</Form.Label>
            <Form.Control
              type="text"
              autoComplete="off"
              autoFocus
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="Placelatitude">
            <Form.Label>Latitude</Form.Label>
            <Form.Control
              type="number"
              min="-90"
              max="90"
              step="any"
              required
              value={latitude}
              onChange={(event) => setLatitude(event.target.value)}
            />
          </Form.Group>
          <Form.Group controlId="Placelongitude">
            <Form.Label>Longitude</Form.Label>
            <Form.Control
              type="number"
              min="-180"
              max="180"
              step="any"
              required
              value={longitude}
              onChange={(event) => setLongitude(event.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button
          variant="primary"
          type="submit"
          form="add-place-form"
          disabled={isSubmitting || !user}
        >
          {isSubmitting ? 'Adding...' : 'Add Place'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AddPlaceModal;