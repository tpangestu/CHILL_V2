import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import MovieRow from "../components/MovieRow";
import MovieDetailModal from "../components/MovieDetailModal";
import MovieFormModal from "../components/MovieFormModal";
import HeroCarousel from "../components/HeroCarousel";
import GenreDropdown from "../components/GenreDropdown";
import { fetchMovies, removeMovie, editMovie } from '../store/moviesSlice';

const Series = () => {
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

  // Setup hero carousel dengan data random dari series saja
  useEffect(() => {
    if (moviesData.length > 0) {
      const allSeries = moviesData.filter(m => m.type === 'series');

      // Shuffle dan ambil 5 series random
      const shuffled = [...allSeries].sort(() => Math.random() - 0.5);
      const randomSeries = shuffled.slice(0, 5);

      setHeroMovies(randomSeries);
    }
  }, [moviesData]);

  // Filter data untuk halaman Series
  const allSeries = moviesData.filter(m => m.type === 'series');
  const continueWatchingSeries = moviesData.filter(m => m.continueWatchingSeries && m.type === 'series');
  const popularSeries = moviesData.filter(m => m.popularSeries && m.type === 'series');
  const topRatedSeries = moviesData.filter(m => m.topRateSeries && m.type === 'series');
  const trendingSeries = moviesData.filter(m => m.trendingSeries && m.type === 'series');
  const newReleaseSeries = moviesData.filter(m => m.releaseDate === '2025' && m.type === 'series');

  // Fungsi untuk menangani klik pada card series - membuka modal detail
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowDetailModal(true);
  };

  // Fungsi untuk menangani tombol play pada card series - navigasi ke halaman watch
  const handlePlayClick = (movie) => {
    navigate('/watch', { state: { movie, isPremium: movie.isPremium } });
  };

  // Fungsi untuk menangani pemilihan genre dari dropdown
  const handleGenreSelect = (genre) => {
    console.log("Selected genre:", genre);
    // TODO: Filter series by selected genre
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
      {/* Hero Carousel dengan data random dari series saja */}
      <div className="relative">
        {/* Genre Dropdown - Dropdown untuk filter berdasarkan genre (hanya tampil di desktop) */}
        <div className="hidden md:block absolute top-8 left-6 z-20">
          <GenreDropdown onGenreSelect={handleGenreSelect} />
        </div>

        <HeroCarousel movies={heroMovies} onMovieClick={handleMovieClick} />
      </div>

      {/* Series Rows - Deretan series yang dikelompokkan berdasarkan kategori */}
      <div className="relative z-10">
        <MovieRow
          title="Melanjutkan Tonton Series"
          movies={continueWatchingSeries}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
          layout="landscape"
        />
        <MovieRow
          title="Series Terpopuler Saat Ini"
          movies={popularSeries.length > 0 ? popularSeries : allSeries.slice(0, 10)}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Top Rating Series"
          movies={topRatedSeries.length > 0 ? topRatedSeries : allSeries.slice(0, 10)}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Series Trending"
          movies={trendingSeries.length > 0 ? trendingSeries : allSeries.slice().reverse().slice(0, 10)}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
        <MovieRow
          title="Rilis Baru"
          movies={newReleaseSeries}
          onMovieClick={handleMovieClick}
          onPlayClick={handlePlayClick}
          onEditClick={handleEditMovie}
          onDeleteClick={handleDeleteMovie}
        />
      </div>

      {/* Modals - Modal untuk menampilkan detail series yang dipilih */}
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

export default Series;
