

export const register = ($axios, userData) => {
  return $axios.$post('/register', userData)
}

export const login = ($axios, userData) => {
  return $axios.$post('/login', userData)
}
