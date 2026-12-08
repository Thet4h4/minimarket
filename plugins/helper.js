export default (context, inject) => {
  const isEmpty = (v) => {
    return (
      v === null ||
      v === undefined ||
      (typeof v === 'string' && v.trim() === '') ||
      (Array.isArray(v) && v.length === 0)
    )
  }

  const rules = () => {
    return [
      {
        name: 'required',
        rule: (v) => !isEmpty(v) || 'This field is required',
      },
      {
        name: 'email',
        rule: (v) => isEmpty(v) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Invalid email address',
      },
      {
        name: 'phone',
        rule: (v) => isEmpty(v) || /^09\d{9}$/.test(v) || 'Invalid phone number',
      },
      {
        name: 'username',
        rule: (v) =>
          isEmpty(v) ||
          /^[a-zA-Z0-9_]{3,20}$/.test(v) ||
          'Username must contain 3 to 20 letters, numbers or underscores',
      },
      {
        name: 'password',
        rule: (v) => isEmpty(v) || v.length >= 6 || 'Password must contain at least 6 characters',
      },
      {
        name: 'postalCode',
        rule: (v) => isEmpty(v) || /^\d{10}$/.test(v) || 'Postal code must contain 10 digits',
      },
      {
        name: 'minLength',
        rule:
          (length, message = `Minimum ${length} characters required`) =>
          (v) =>
            isEmpty(v) || v.length >= length || message,
      },
      {
        name: 'maxLength',
        rule:
          (length, message = `Maximum ${length} characters allowed`) =>
          (v) =>
            isEmpty(v) || v.length <= length || message,
      },
      {
        name: 'minValue',
        rule:
          (min, message = `Minimum value is ${min}`) =>
          (v) =>
            isEmpty(v) || (typeof v === 'number' && Number.isFinite(v) && v >= min) || message,
      },
      {
        name: 'maxValue',
        rule:
          (max, message = `Maximum value is ${max}`) =>
          (v) =>
            isEmpty(v) || (typeof v === 'number' && Number.isFinite(v) && v <= max) || message,
      },
      {
        name: 'passwordMatch',
        rule:
          (password, message = 'Passwords do not match') =>
          (v) =>
            isEmpty(v) || v === password || message,
      },
    ]
  }

  inject('rules', rules)
}
