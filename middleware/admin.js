export default function ({ store, redirect, error }) {
  if (process.server) return

  if (!store.getters.isAuthenticated) {
    return redirect('/login')
  }

  if (!store.getters.isAdmin) {
    return error({
      statusCode: 403,
      message: 'Access denied.',
    })
  }
}
