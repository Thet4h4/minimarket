const isEmpty = (value) => {
  return (
    value === null ||
    value === undefined ||
    (typeof value === 'string' && value.trim() === '') ||
    (Array.isArray(value) && value.length === 0)
  )
}

export const required = (message = 'This field is required') => {
  return (value) => !isEmpty(value) || message
}

export const email = (message = 'Invalid email address') => {
  return (value) => {
    return isEmpty(value) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || message
  }
}

export const minLength = (length, message = `Minimum ${length} characters required`) => {
  return (value) => {
    return isEmpty(value) || value.length >= length || message
  }
}

export const maxLength = (length, message = `Maximum ${length} characters allowed`) => {
  return (value) => {
    return isEmpty(value) || value.length <= length || message
  }
}

export const minValue = (min, message = `Minimum value is ${min}`) => {
  return (value) => {
    return (
      isEmpty(value) ||
      (typeof value === 'number' && Number.isFinite(value) && value >= min) ||
      message
    )
  }
}

export const maxValue = (max, message = `Maximum value is ${max}`) => {
  return (value) => {
    return (
      isEmpty(value) ||
      (typeof value === 'number' && Number.isFinite(value) && value <= max) ||
      message
    )
  }
}
