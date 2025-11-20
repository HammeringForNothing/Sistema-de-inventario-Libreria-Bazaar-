const BASE_URL = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`
  const token = (() => { try { return localStorage.getItem('token') } catch (e) { return null } })()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(url, {
    headers,
    ...options
  })
  const text = await res.text()
  try { return JSON.parse(text) } catch (e) { return text }
}

export const productosAPI = {
  list: () => request('/productos', { method: 'GET' }),
  get: (id) => request(`/productos/${id}`, { method: 'GET' }),
  create: (data) => request('/productos', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/productos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/productos/${id}`, { method: 'DELETE' })
}

export const categoriasAPI = {
  list: () => request('/categorias', { method: 'GET' }),
  create: (data) => request('/categorias', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/categorias/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/categorias/${id}`, { method: 'DELETE' })
}

export const proveedoresAPI = {
  list: () => request('/proveedores', { method: 'GET' }),
  get: (id) => request(`/proveedores/${id}`, { method: 'GET' }),
  create: (data) => request('/proveedores', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/proveedores/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/proveedores/${id}`, { method: 'DELETE' })
}

export const clientesAPI = {
  list: () => request('/clientes', { method: 'GET' }),
  create: (data) => request('/clientes', { method: 'POST', body: JSON.stringify(data) }),
  get: (id) => request(`/clientes/${id}`, { method: 'GET' }),
  update: (id, data) => request(`/clientes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/clientes/${id}`, { method: 'DELETE' })
}

export const ventasAPI = {
  list: () => request('/ventas', { method: 'GET' }),
  create: (data) => request('/ventas', { method: 'POST', body: JSON.stringify(data) }),
  cancel: (id) => request(`/ventas/${id}`, { method: 'DELETE' })
}

export const comprasAPI = {
  list: () => request('/compras', { method: 'GET' }),
  create: (data) => request('/compras', { method: 'POST', body: JSON.stringify(data) }),
  cancel: (id) => request(`/compras/${id}`, { method: 'DELETE' })
}

export const reportesAPI = {
  estadisticas: () => request('/reportes/estadisticas', { method: 'GET' }),
  stockBajo: () => request('/reportes/stock-bajo', { method: 'GET' }),
  productosCaducados: () => request('/reportes/productos-caducados', { method: 'GET' })
}

export const authAPI = {
  login: (username, password) => request('/login', { method: 'POST', body: JSON.stringify({ username, password }) })
}

export default { productosAPI, categoriasAPI, proveedoresAPI, clientesAPI, ventasAPI, comprasAPI, reportesAPI, authAPI }
