import axios from 'axios'

const BASE_URL = 'https://api.escuelajs.co/api/v1'

export const getUsuarios = () =>
  axios.get(`${BASE_URL}/users`).then(res => res.data)
