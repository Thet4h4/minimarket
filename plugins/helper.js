export default (context, inject) => {
  const isEmpty = (v) => {
    return (
      v === null ||
      v === undefined ||
      (typeof v === 'string' && v.trim() === '') ||
      (Array.isArray(v) && v.length === 0)
    )
  }

  const rules = {
    required: (v) => !isEmpty(v) || 'This field is required',

    email: (v) => isEmpty(v) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Invalid email address',

    phone: (v) => isEmpty(v) || /^09\d{9}$/.test(v) || 'Invalid phone number',

    username: (v) =>
      isEmpty(v) ||
      /^[a-zA-Z0-9_]{3,20}$/.test(v) ||
      'Username must contain 3 to 20 letters, numbers or underscores',

    password: (v) => isEmpty(v) || v.length >= 6 || 'Password must contain at least 6 characters',

    postalCode: (v) => isEmpty(v) || /^\d{10}$/.test(v) || 'Postal code must contain 10 digits',

    minLength:
      (length, message = `Minimum ${length} characters required`) =>
      (v) =>
        isEmpty(v) || v.length >= length || message,

    maxLength:
      (length, message = `Maximum ${length} characters allowed`) =>
      (v) =>
        isEmpty(v) || v.length <= length || message,

    minValue:
      (min, message = `Minimum value is ${min}`) =>
      (v) =>
        isEmpty(v) || (typeof v === 'number' && Number.isFinite(v) && v >= min) || message,

    maxValue:
      (max, message = `Maximum value is ${max}`) =>
      (v) =>
        isEmpty(v) || (typeof v === 'number' && Number.isFinite(v) && v <= max) || message,

    passwordMatch:
      (password, message = 'Passwords do not match') =>
      (v) =>
        isEmpty(v) || v === password || message,
  }

  inject('rules', rules)
}
