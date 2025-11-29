import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import MovieCard from '../components/MovieCard';
import MovieDetailModal from '../components/MovieDetailModal';
import MovieFormModal from '../components/MovieFormModal';
import { fetchMovies, removeMovie, editMovie } from '../store/moviesSlice';

const MyList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items: moviesData, loading } = useSelector((state) => state.movies);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  // Fetch movies saat component mount
  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  // Daftar film favorit (gabungan movies dan series)
  const allFilms = moviesData.filter(m => m.type === 'film');
  const allSeries = moviesData.filter(m => m.type === 'series');
  const myList = [...allFilms.slice(0, 6), ...allSeries.slice(0, 6)];

  // Handler untuk menampilkan detail film
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowDetailModal(true);
  };

  // Handler untuk memutar film
  const handlePlayClick = (movie) => {
    navigate('/watch', { state: { movie, isPremium: movie.isPremium } });
  };

  // Handler untuk delete movie
  const handleDeleteMovie = async (movie) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus "${movie.title}"?`)) {
      await dispatch(removeMovie(movie.id));
    }
  };

  // Handler untuk edit movie
  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setShowFormModal(true);
  };

  // Handler untuk submit form (edit movie)
  const handleFormSubmit = async (formData) => {
    try {
      if (editingMovie) {
        await dispatch(editMovie({ id: editingMovie.id, movieData: formData }));
      }
      setShowFormModal(false);
      setEditingMovie(null);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-10 md:pt-20 px-5 md:px-20">
      <div className="px-4 md:px-8 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Daftar Saya</h1>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {myList.map((movie) => (
            <MovieCard
              key={movie.id}
              {...movie}
              onClick={() => handleMovieClick(movie)}
              onPlayClick={() => handlePlayClick(movie)}
              onEditClick={() => handleEditMovie(movie)}
              onDeleteClick={() => handleDeleteMovie(movie)}
            />
          ))}
        </div>
      </div>

      {/* Modal Detail Film */}
      <MovieDetailModal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        movie={selectedMovie}
      />

      {/* Modal Form Edit */}
      <MovieFormModal
        isOpen={showFormModal}
        onClose={() => {
          setShowFormModal(false);
          setEditingMovie(null);
        }}
        onSubmit={handleFormSubmit}
        movie={editingMovie}
        loading={loading}
      />
    </div>
  );
};

export default MyList;
