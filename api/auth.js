export const loginWithApi = async (api, credentials) => {
  const formData = new FormData()

  formData.append('username', credentials.username)
  formData.append('password', credentials.password)

  const response = await api.$post('/auth/login', formData)

  return {
    token: response.data.Authorization,
    user: response.data.user,
  }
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
  const response = await api.$post('/auth/user')

  const user = response.data?.user || response.data

  if (!user?.id) {
    throw new Error('Invalid user response.')
  }

  return user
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
