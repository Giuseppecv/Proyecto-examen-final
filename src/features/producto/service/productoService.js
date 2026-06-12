import axios from 'axios'

const BASE_URL = 'https://api.escuelajs.co/api/v1'

export const getProductos = () =>
  axios.get(`${BASE_URL}/products?limit=40`).then(res => res.data)

export const getProductoById = (id) =>
  axios.get(`${BASE_URL}/products/${id}`).then(res => res.data)
