export const loginWithApi = async (api, credentials) => {
  const response = await api.$post('/auth/login', credentials)

  return response.data
}

export const register = async (api, userData) => {
  const response = await api.$post('/auth/register', userData)

  return response.data
}

export const refreshAccessToken = async (api, refreshToken) => {
  const response = await api.$post(
    '/auth/refresh',
    {
      refreshToken,
    },
    {
      skipAuth: true,
    }
  )

  return response.data
}

export const getCurrentUser = async (api) => {
  const response = await api.$get('/auth/me')

  return response.data.user || response.data
}

export const logoutFromApi = (api, token) => {
  return api.$post(
    '/auth/logout',
    {},
    {
      skipAuth: true,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )
}
