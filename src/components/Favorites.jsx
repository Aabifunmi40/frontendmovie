import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Favorites = ({ token }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      setLoading(true);
      // Use the correct endpoint: /api/auth/favorites
      axios
        .get('https://backendmovie-2hs5.onrender.com/api/auth/favorites', {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => {
          setFavorites(response.data.favorites || []);
          setError('');
        })
        .catch((err) => {
          console.error('Fetch favorites error:', err.response || err);
          setError(
            `Error fetching favorites: ${
              err.response?.status === 404
                ? 'Favorites endpoint not found'
                : err.response?.data?.message || err.message
            }`
          );
        })
        .finally(() => setLoading(false));
    } else {
      setError('No authentication token provided');
      setLoading(false);
    }
  }, [token]);

  // Fetch movie details for each favorite
  useEffect(() => {
    if (favorites.length > 0 && token) {
      const fetchMovieDetails = async () => {
        try {
          const moviePromises = favorites.map((movieId) =>
            axios.get(`https://backendmovie-2hs5.onrender.com/api/movies/${movieId}`, {
              headers: { Authorization: `Bearer ${token}` },
            })
          );
          const movieResponses = await Promise.all(moviePromises);
          setFavorites(movieResponses.map((res) => res.data));
        } catch (err) {
          console.error('Error fetching movie details:', err.response || err);
          setError('Error fetching movie details for favorites: ' + (err.response?.data?.message || err.message));
        }
      };
      fetchMovieDetails();
    }
  }, [favorites.length, token]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;
  if (favorites.length === 0) return <p className="text-center text-gray-500">No favorites yet.</p>;

  return (
    <div className="p-4 text-gray-900">
      <h2 className="text-2xl font-bold mb-4">Favorites</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.map((movie) => (
          <li key={movie.id} className="p-4 bg-white rounded-lg shadow-md flex flex-col items-center">
            {movie.poster_path ? (
              <img
                src={movie.poster_path}
                alt={movie.title}
                className="w-full h-64 object-cover rounded mb-2"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded mb-2">
                No Image Available
              </div>
            )}
            <p className="text-lg font-semibold text-center">{movie.title || `Movie ID: ${movie.id}`}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Favorites;