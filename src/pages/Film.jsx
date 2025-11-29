import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import MovieRow from '../components/MovieRow';
import MovieDetailModal from '../components/MovieDetailModal';
import MovieFormModal from '../components/MovieFormModal';
import HeroCarousel from '../components/HeroCarousel';
import GenreDropdown from '../components/GenreDropdown';
import { fetchMovies, removeMovie, editMovie } from '../store/moviesSlice';

const Film = () => {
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

  // Setup hero carousel dengan data random dari film saja
  useEffect(() => {
    if (moviesData.length > 0) {
      const allFilms = moviesData.filter(m => m.type === 'film');

      // Shuffle dan ambil 5 film random
      const shuffled = [...allFilms].sort(() => Math.random() - 0.5);
      const randomFilms = shuffled.slice(0, 5);

      setHeroMovies(randomFilms);
    }
  }, [moviesData]);

  // Filter data untuk halaman Film
  const allFilms = moviesData.filter(m => m.type === 'film');
  const continueWatchingFilms = moviesData.filter(m => m.continueWatchingFilm && m.type === 'film');
  const achievementFilms = moviesData.filter(m => m.popularFilm && m.type === 'film');
  const topRatedFilms = moviesData.filter(m => m.topRateFilm && m.type === 'film');
  const trendingFilms = moviesData.filter(m => m.trendingFilm && m.type === 'film');
  const newReleaseFilms = moviesData.filter(m => m.releaseDate === '2025' && m.type === 'film');

  // Fungsi untuk menangani klik pada card film - membuka modal detail
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowDetailModal(true);
  };

  // Fungsi untuk menangani tombol play pada card film - navigasi ke halaman watch
  const handlePlayClick = (movie) => {
    navigate('/watch', { state: { movie, isPremium: movie.isPremium } });
  };

  // Fungsi untuk menangani pemilihan genre dari dropdown
  const handleGenreSelect = (genre) => {
    console.log('Selected genre:', genre);
    // TODO: Filter movies by selected genre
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
   <div className="min-h-screen bg-black pb-12">
      {/* Hero Carousel dengan data random dari film saja */}
      <div className="relative">
        {/* Genre Dropdown - Dropdown untuk filter berdasarkan genre (hanya tampil di desktop) */}
        <div className="hidden md:block absolute top-8 left-6 z-20">
          <GenreDropdown onGenreSelect={handleGenreSelect} />
        </div>

        <HeroCarousel movies={heroMovies} onMovieClick={handleMovieClick} />
      </div>

      {/* Film Rows - Deretan film yang dikelompokkan berdasarkan kategori */}
      <div className="relative z-10">
        <MovieRow
          title="Melanjutkan Tonton Film"
          movies={continueWatchingFilms}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
          layout="landscape"
        />
        <MovieRow
          title="Film Pencapaian Chill"
          movies={achievementFilms.length > 0 ? achievementFilms : allFilms.slice(0, 10)}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Top Rating Film Hari Ini"
          movies={topRatedFilms.length > 0 ? topRatedFilms : allFilms.slice(0, 10)}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Film Trending"
          movies={trendingFilms.length > 0 ? trendingFilms : allFilms.slice().reverse().slice(0, 10)}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Rilis Baru"
          movies={newReleaseFilms}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
      </div>

      {/* Modals - Modal untuk menampilkan detail film yang dipilih */}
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

export default Film;
