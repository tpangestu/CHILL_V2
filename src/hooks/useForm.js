import { useState } from 'react';

/**
 * Custom hook untuk mengelola form state dan handling
 * @param {Object} initialValues - Nilai awal form
 * @param {Function} onSubmit - Callback function saat form disubmit
 * @returns {Object} Form state dan handlers
 */
export const useForm = (initialValues = {}, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handler untuk perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });

    // Clear error untuk field yang sedang diubah
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  // Handler untuk submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      await onSubmit(values);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form ke nilai awal
  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setIsSubmitting(false);
  };

  // Set error manual
  const setError = (field, message) => {
    setErrors({
      ...errors,
      [field]: message,
    });
  };

  // Set multiple values sekaligus
  const setFormValues = (newValues) => {
    setValues({
      ...values,
      ...newValues,
    });
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setError,
    setFormValues,
    setValues,
  };
};
