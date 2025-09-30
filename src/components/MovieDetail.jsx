import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const MovieDetail = ({ token }) => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const addToFavorites = async (movieId) => {
    try {
      await axios.post(
        'http://localhost:5000/api/auth/favorites',
        { movieId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Movie added to favorites!');
    } catch (err) {
      console.error('Error adding favorite:', err.response || err);
      setError(
        `Error adding favorite: ${
          err.response?.status === 401
            ? 'Unauthorized - please log in again'
            : err.response?.data?.message || err.message
        }`
      );
    }
  };

  useEffect(() => {
    if (token && id) {
      setLoading(true);
      axios
        .get(`https://backendmovie-2hs5.onrender.com/api/movies/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => {
          setMovie(response.data);
          setError('');
        })
        .catch((err) => {
          console.error('Fetch movie error:', err.response || err);
          setError(
            `Error fetching movie details: ${
              err.response?.status === 404
                ? 'Movie not found'
                : err.response?.data?.message || err.message
            }`
          );
        })
        .finally(() => setLoading(false));
    } else {
      setError('No authentication token or movie ID provided');
      setLoading(false);
    }
  }, [token, id]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;
  if (!movie) return <p className="text-center">No movie details available.</p>;

  return (
    <div className="p-4 text-gray-900 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">{movie.title}</h2>
      {movie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-96 object-cover rounded mb-4"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-96 bg-gray-200 flex items-center justify-center rounded mb-4">
          No Image Available
        </div>
      )}
      <p className="text-lg mb-2"><strong>Overview:</strong> {movie.overview || 'No overview available'}</p>
      <p className="text-lg mb-2"><strong>Release Date:</strong> {movie.release_date || 'N/A'}</p>
      <p className="text-lg mb-2"><strong>Rating:</strong> {movie.vote_average || 'N/A'} / 10</p>
      <div className="flex gap-4">
        <button
          onClick={() => addToFavorites(id)}
          className="mt-4 bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Add to Favorites
        </button>
        <button
          onClick={() => window.history.back()}
          className="mt-4 bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Back to Search
        </button>
      </div>
    </div>
  );
};

export default MovieDetail;