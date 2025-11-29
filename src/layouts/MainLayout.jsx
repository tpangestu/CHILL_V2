import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MovieFormModal from '../components/MovieFormModal';
import { addMovie, editMovie } from '../store/moviesSlice';

const MainLayout = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.movies);
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  const handleAddMovie = () => {
    setEditingMovie(null);
    setShowFormModal(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingMovie) {
        await dispatch(editMovie({ id: editingMovie.id, movieData: formData }));
      } else {
        await dispatch(addMovie(formData));
      }
      setShowFormModal(false);
      setEditingMovie(null);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="min-h-screen bg-black w-full overflow-x-hidden">
      <Navbar onAddMovie={handleAddMovie} />
      <main className="pt-16 w-full">
        <Outlet />
      </main>
      <Footer />

      {/* Modal Form Add/Edit - Global di MainLayout */}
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

export default MainLayout;
