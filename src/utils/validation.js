// ============================================================
// LESSON: Validating user input
// ------------------------------------------------------------
// A validate function takes the form values and returns an
// "errors" object. Empty object = everything is valid.
//   { email: 'Please enter a valid email' }
// Keeping these as plain functions makes them easy to reuse/test.
// ============================================================

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckout(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email';
  }

  const digits = values.phone.replace(/\D/g, ''); // keep numbers only
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Phone number must be 10-13 digits';
  }

  if (values.address.trim().length < 5) {
    errors.address = 'Please enter your full address';
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = 'You must accept the terms';
  }

  return errors;
}

export function validateReview(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (values.rating < 1) {
    errors.rating = 'Tap a star to give a rating';
  }

  if (values.comment.trim().length < 5) {
    errors.comment = 'Comment must be at least 5 characters';
  }

  return errors;
}
