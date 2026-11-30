import axios from 'axios'

const baseUrl = '/api/users'

const create = async (newUser) => {
  const response = await axios.post(baseUrl, newUser)
  return response.data
}

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}
const updateUser = async (userData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  const response = await axios.put(baseUrl, userData, config)
  return response.data

}

export default {
  create,
  getAll,
  updateUser
}

