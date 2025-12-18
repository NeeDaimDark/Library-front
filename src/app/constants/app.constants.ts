

export const APP_CONFIG = {
  NAME: 'Library Management System',
  VERSION: '1.0.0',
  STORAGE_KEYS: {
    AUTH_TOKEN: 'auth_token',
    USER_DATA: 'user_data'
  }
};

export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MIN_USERNAME_LENGTH: 3,
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  BOOK: {
    TITLE_MAX_LENGTH: 255,
    AUTHOR_MAX_LENGTH: 255,
    ISBN_MAX_LENGTH: 20,
    YEAR_MIN: 1000,
    YEAR_MAX: 2100
  }
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

export const ERROR_MESSAGES = {
  LOGIN_FAILED: 'Login failed. Please try again.',
  REGISTER_FAILED: 'Registration failed. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Unauthorized. Please login again.',
  INVALID_INPUT: 'Invalid input. Please check your data.',
  BOOK_LOAD_FAILED: 'An unexpected error occurred while loading the book.',
  BOOK_CREATE_FAILED: 'An unexpected error occurred. Please try again.',
  BOOK_UPDATE_FAILED: 'An unexpected error occurred. Please try again.',
  BOOK_DELETE_FAILED: 'Failed to delete book',
  BOOK_LOAD_DETAILS_FAILED: 'Failed to load book details',
  BOOK_ID_NOT_FOUND: 'Book ID not found',
  VALIDATION_FAILED: 'Please fill in all required fields correctly',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  SESSION_EXPIRED: 'Your session expired. Please login again.',
  BOOK_NOT_FOUND: 'Book not found',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_CHECK_INPUT: 'Please check your input and try again',
  UNEXPECTED_ERROR: 'An unexpected error occurred. Please try again.'
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  REGISTER_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
  BOOK_CREATE_SUCCESS: '✓ Book created successfully! Redirecting...',
  BOOK_UPDATE_SUCCESS: '✓ Book updated successfully! Redirecting...'
};

export const FIELD_ERRORS = {
  TITLE: {
    REQUIRED: 'Title is required',
    MAX_LENGTH: `Title must be less than ${VALIDATION.BOOK.TITLE_MAX_LENGTH} characters`
  },
  AUTHOR: {
    REQUIRED: 'Author is required',
    MAX_LENGTH: `Author must be less than ${VALIDATION.BOOK.AUTHOR_MAX_LENGTH} characters`
  },
  ISBN: {
    MAX_LENGTH: `ISBN must be less than ${VALIDATION.BOOK.ISBN_MAX_LENGTH} characters`
  },
  YEAR: {
    MIN: `Year must be at least ${VALIDATION.BOOK.YEAR_MIN}`,
    MAX: `Year cannot exceed ${VALIDATION.BOOK.YEAR_MAX}`
  }
};

export const CONFIRMATIONS = {
  DELETE_BOOK: 'Are you sure you want to delete this book? This action cannot be undone.'
};

export const ALERTS = {
  DELETE_ERROR: 'Error: ',
  PASSWORD_MISMATCH: 'Passwords do not match'
};

export const DATE_FORMAT = {
  LOCALE: 'en-US',
  OPTIONS: {
    year: 'numeric' as const,
    month: 'long' as const,
    day: 'numeric' as const,
    hour: '2-digit' as const,
    minute: '2-digit' as const
  },
  LIST_OPTIONS: {
    year: 'numeric' as const,
    month: 'short' as const,
    day: 'numeric' as const
  },
  EMPTY_VALUE: '—'
};
