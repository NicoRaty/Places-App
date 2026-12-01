import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import zxcvbn from 'zxcvbn';
import { apiUrl, readApiResponse } from './api';
import { regexes } from './regex';

interface RegisterModalProps {
  show: boolean;
  onHide: () => void;
  onRegisterSuccess?: (userName: string) => void;
}

interface RegisterResponse {
  id?: string | number;
  name?: string;
}

async function registerRequest(userName: string, password: string) {
  const response = await fetch(apiUrl('users'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: userName, password }),
  });

  return readApiResponse<RegisterResponse>(response, 'Registration failed.');
}

function RegisterModal({ show, onHide, onRegisterSuccess }: RegisterModalProps) {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{
    userName?: string;
    password?: string;
    form?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (show) {
      setUserName('');
      setPassword('');
      setErrors({});
      setSubmitting(false);
    }
  }, [show]);

  const validateForm = () => {
    const nextErrors: {
      userName?: string;
      password?: string;
    } = {};

    const trimmedName = userName.trim();
    const userError = regexes.username(trimmedName);
    if (userError) {
      nextErrors.userName = userError;
    }

    const passwordRegexError = regexes.password(password);
    if (passwordRegexError) {
      nextErrors.password = passwordRegexError;
    } else {
      const strength = zxcvbn(password, trimmedName ? [trimmedName] : []);
      if (strength.score < 3) {
        nextErrors.password =
          strength.feedback.warning ||
          'Password is too weak.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const trimmedName = userName.trim();
      await registerRequest(trimmedName, password);
      onRegisterSuccess?.(trimmedName);
      onHide();
    } catch (err) {
      setErrors({
        form: err instanceof Error ? err.message : 'Registration failed.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Register</Modal.Title>
      </Modal.Header>
      <Form noValidate onSubmit={handleSubmit}>
        <Modal.Body>
          {errors.form && (
            <Alert variant="danger" className="mb-3">
              {errors.form}
            </Alert>
          )}

          <Form.Group className="mb-3" controlId="Registername">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              autoComplete="username"
              autoFocus
              value={userName}
              isInvalid={Boolean(errors.userName)}
              onChange={(e) => {
                setUserName(e.target.value);
                if (errors.userName) setErrors((prev) => ({ ...prev, userName: undefined }));
              }}
            />
            <Form.Control.Feedback type="invalid">{errors.userName}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="registerPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              autoComplete="new-password"
              value={password}
              isInvalid={Boolean(errors.password)}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
              }}
            />
            <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" type="button" onClick={onHide} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default RegisterModal;
