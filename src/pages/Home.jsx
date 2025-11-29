import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import MovieRow from '../components/MovieRow';
import MovieDetailModal from '../components/MovieDetailModal';
import MovieFormModal from '../components/MovieFormModal';
import HeroCarousel from '../components/HeroCarousel';
import { fetchMovies, removeMovie, editMovie } from '../store/moviesSlice';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items: moviesData, loading } = useSelector((state) => state.movies);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [heroMovies, setHeroMovies] = useState([]);

  // Fetch movies saat component mount
  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  // Setup hero carousel dengan data random dari film dan series
  useEffect(() => {
    if (moviesData.length > 0) {
      // Ambil semua film dan series
      const allMovies = moviesData.filter(m => m.type === 'film' || m.type === 'series');

      // Shuffle dan ambil 10 item random
      const shuffled = [...allMovies].sort(() => Math.random() - 1.0);
      const randomMovies = shuffled.slice(0, 10);

      setHeroMovies(randomMovies);
    }
  }, [moviesData]);

  // Handler saat film diklik untuk menampilkan detail
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowDetailModal(true);
  };

  // Handler untuk memutar film dari card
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


  // Filter data berdasarkan section flags
  const continueWatchingMovies = moviesData.filter(m => m.continueWatching);
  const topRatedMovies = moviesData.filter(m => m.topRate);
  const trendingMovies = moviesData.filter(m => m.trending);
  const newReleaseMovies = moviesData.filter(m => m.releaseDate === '2025' || m.releaseDate === '2026');

  return (
    <div className="min-h-screen bg-black pb-12">
      {/* Hero Carousel dengan data random dari film dan series */}
      <HeroCarousel movies={heroMovies} onMovieClick={handleMovieClick} />

      {/* Baris-baris Film */}
      <div className="relative z-10">
        <MovieRow
          title="Melanjutkan Tonton Film"
          movies={continueWatchingMovies}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
          layout="landscape"
        />
        <MovieRow
          title="Top Rating Film dan Series Hari ini"
          movies={topRatedMovies}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Film dan Series Trending"
          movies={trendingMovies}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Rilis Baru"
          movies={newReleaseMovies}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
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

export default Home;