import { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../services/authService';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getProfile();

        setFormData({
          name: profile.name,
          email: profile.email
        });
      } catch {
        setError('Could not load profile.');
      }
    };

    loadProfile();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage('');
    setError('');

    try {
      await updateProfile(formData);
      setMessage('Profile updated successfully.');
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Could not update profile.'
      );
    }
  };

  return (
    <main className="page-container">
      <section className="auth-card">
        <p className="page-subtitle">MY ACCOUNT</p>

        <h1>Profile</h1>

        <p>
          <strong>Role:</strong> {user?.role}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="profile-name">
              Name
            </label>

            <input
              id="profile-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-email">
              Email
            </label>

            <input
              id="profile-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {message && (
            <p className="success-message">
              {message}
            </p>
          )}

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="primary-button form-button"
          >
            Save changes
          </button>
        </form>
      </section>
    </main>
  );
}

export default Profile;