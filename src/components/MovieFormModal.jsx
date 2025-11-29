import { useState, useEffect } from "react";
import { X } from "lucide-react";

const MovieFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  movie = null,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    rating: "",
    genre: "",
    duration: "",
    releaseDate: "",
    type: "film",
    isPremium: false,
    topTenRank: false,
    newEps: false,
    image: "",
    imageLandscape: "",
    sinopsis: "",
    progress: 0,
    // Halaman Home
    continueWatching: false,
    topRate: false,
    trending: false,
    // Halaman Series
    continueWatchingSeries: false,
    topRateSeries: false,
    popularSeries: false,
    trendingSeries: false,
    // Halaman Film
    continueWatchingFilm: false,
    topRateFilm: false,
    popularFilm: false,
    trendingFilm: false,
  });

  useEffect(() => {
    if (movie) {
      setFormData(movie);
    } else {
      // Reset form
      setFormData({
        title: "",
        rating: "",
        genre: "",
        duration: "",
        releaseDate: "",
        type: "film",
        isPremium: false,
        topTenRank: false,
        newEps: false,
        image: "",
        imageLandscape: "",
        sinopsis: "",
        progress: 0,
        continueWatching: false,
        topRate: false,
        trending: false,
        continueWatchingSeries: false,
        topRateSeries: false,
        popularSeries: false,
        trendingSeries: false,
        continueWatchingFilm: false,
        topRateFilm: false,
        popularFilm: false,
        trendingFilm: false,
      });
    }
  }, [movie, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Jika mengubah type, reset checkboxes yang tidak relevan
    if (name === "type") {
      const updates = { [name]: value };

      if (value === "film") {
        // Reset semua checkboxes halaman series
        updates.continueWatchingSeries = false;
        updates.topRateSeries = false;
        updates.popularSeries = false;
        updates.trendingSeries = false;
      } else if (value === "series") {
        // Reset semua checkboxes halaman film
        updates.continueWatchingFilm = false;
        updates.topRateFilm = false;
        updates.popularFilm = false;
        updates.trendingFilm = false;
      }

      setFormData((prev) => ({
        ...prev,
        ...updates,
      }));
    } else if (name === "isPremium") {
      // Jika Premium dicentang, reset New Eps
      const updates = { [name]: checked };
      if (checked) {
        updates.newEps = false;
      }
      setFormData((prev) => ({
        ...prev,
        ...updates,
      }));
    } else if (name === "newEps") {
      // Jika New Eps dicentang, reset Premium
      const updates = { [name]: checked };
      if (checked) {
        updates.isPremium = false;
      }
      setFormData((prev) => ({
        ...prev,
        ...updates,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-gray-900 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-700">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white">
            {movie ? "Edit Movie/Series" : "Tambah Movie/Series"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">
              Informasi Dasar
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Rating
                </label>
                <input
                  type="text"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 8.5"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Genre
                </label>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Action, Drama"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 2j 30m or 24 Episode"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Release Date
                </label>
                <input
                  type="text"
                  name="releaseDate"
                  value={formData.releaseDate}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 2025"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="film">Film</option>
                  <option value="series">Series</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300">
                  Progress (0-100%)
                </label>
                <span className="block text-xs text-gray-400 mb-2">
                  wajib isi jika akan ditampilakan di section 'Melanjutkan
                  Menonton'
                </span>
                <input
                  type="number"
                  name="progress"
                  value={formData.progress}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                URL Image Portrait
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                placeholder="https://ik.imagekit.io/5bezun0uk/p_zootopia.png?updatedAt=1763620843809"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                URL Image Landscape
              </label>
              <input
                type="text"
                name="imageLandscape"
                value={formData.imageLandscape}
                onChange={handleChange}
                required
                placeholder="https://ik.imagekit.io/5bezun0uk/l_zootopia.png?updatedAt=1763620847285"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Sinopsis
              </label>
              <textarea
                name="sinopsis"
                value={formData.sinopsis}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Labels */}
          <div className="space-y-4 pb-4 md:pb-8">
            <div className="flex-column">
              <h3 className="text-lg font-semibold text-white">Label</h3>
              <span className="text-xs text-gray-400">pilih label card</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label
                className={`flex items-center space-x-3 ${
                  formData.newEps
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="isPremium"
                  checked={formData.isPremium}
                  onChange={handleChange}
                  disabled={formData.newEps}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Tampilkan label Premium?</span>
              </label>

              <label className="flex items-center space-x-3 text-white cursor-pointer">
                <input
                  type="checkbox"
                  name="topTenRank"
                  checked={formData.topTenRank}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                />
                <span>Tampilkan label Top Ten?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.isPremium
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="newEps"
                  checked={formData.newEps}
                  onChange={handleChange}
                  disabled={formData.isPremium}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Tampilkan label New Eps?</span>
              </label>
            </div>
            <hr className="text-gray-700" />
          </div>

          {/* Halaman Home */}
          <div className="space-y-4 pb-4 md:pb-8">
            <div className="flex-column">
              <h3 className="text-lg font-semibold text-white">Halaman Home</h3>
              <span className="text-xs text-gray-400">
                pilih disection mana card akan tampil
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex items-center space-x-3 text-white cursor-pointer">
                <input
                  type="checkbox"
                  name="continueWatching"
                  checked={formData.continueWatching}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                />
                <span>Continue Watch?</span>
              </label>

              <label className="flex items-center space-x-3 text-white cursor-pointer">
                <input
                  type="checkbox"
                  name="topRate"
                  checked={formData.topRate}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                />
                <span>Top Rate?</span>
              </label>

              <label className="flex items-center space-x-3 text-white cursor-pointer">
                <input
                  type="checkbox"
                  name="trending"
                  checked={formData.trending}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                />
                <span>Trending?</span>
              </label>
            </div>
            <hr className="text-gray-700" />
          </div>

          {/* Halaman Series */}
          <div className="space-y-4 pb-4 md:pb-8">
            <div className="flex-column">
              <h3 className="text-lg font-semibold text-white">
                Halaman Series
              </h3>
              <span className="text-xs text-gray-400">
                pilih disection mana card akan tampil
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "film"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="continueWatchingSeries"
                  checked={formData.continueWatchingSeries}
                  onChange={handleChange}
                  disabled={formData.type === "film"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Continue Watch Series?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "film"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="topRateSeries"
                  checked={formData.topRateSeries}
                  onChange={handleChange}
                  disabled={formData.type === "film"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Top Rate Series?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "film"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="popularSeries"
                  checked={formData.popularSeries}
                  onChange={handleChange}
                  disabled={formData.type === "film"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Popular Series?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "film"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="trendingSeries"
                  checked={formData.trendingSeries}
                  onChange={handleChange}
                  disabled={formData.type === "film"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Trending Series?</span>
              </label>
            </div>
            <hr className="text-gray-700" />
          </div>

          {/* Halaman Film */}
          <div className="space-y-4">
            <div className="flex-column">
              <h3 className="text-lg font-semibold text-white">Halaman Film</h3>
              <span className="text-xs text-gray-400">
                pilih disection mana card akan tampil
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "series"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="continueWatchingFilm"
                  checked={formData.continueWatchingFilm}
                  onChange={handleChange}
                  disabled={formData.type === "series"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Continue Watch Film?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "series"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="topRateFilm"
                  checked={formData.topRateFilm}
                  onChange={handleChange}
                  disabled={formData.type === "series"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Top Rate Film?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "series"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="popularFilm"
                  checked={formData.popularFilm}
                  onChange={handleChange}
                  disabled={formData.type === "series"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Popular Film?</span>
              </label>

              <label
                className={`flex items-center space-x-3 ${
                  formData.type === "series"
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-white cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  name="trendingFilm"
                  checked={formData.trendingFilm}
                  onChange={handleChange}
                  disabled={formData.type === "series"}
                  className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span>Trending Film?</span>
              </label>
            </div>
             <hr className="text-gray-700" />
          </div>
            <div className="pt-2">
              <span className="text-xs text-yellow-500"> 
                *note: untuk section 'Rilis Baru' terisi otomatis dengan tahun
                rlis 2025 dan 2026
              </span>
            </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Menyimpan..." : movie ? "Update" : "Tambah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MovieFormModal;
