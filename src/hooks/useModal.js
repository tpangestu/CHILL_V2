import { useState } from 'react';

/**
 * Custom hook untuk mengelola modal state
 * @returns {Object} Modal state dan handlers
 */
export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState(null);

  // Buka modal
  const openModal = (modalData = null) => {
    setData(modalData);
    setIsOpen(true);
  };

  // Tutup modal
  const closeModal = () => {
    setIsOpen(false);
    // Delay clear data agar animasi tutup smooth
    setTimeout(() => setData(null), 300);
  };

  // Toggle modal (buka/tutup)
  const toggleModal = () => {
    if (isOpen) {
      closeModal();
    } else {
      openModal();
    }
  };

  return {
    isOpen,
    data,
    openModal,
    closeModal,
    toggleModal,
  };
};
