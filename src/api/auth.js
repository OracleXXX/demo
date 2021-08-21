import request from './request'

const authApi = {
  login (data) {
    return request.post('/employees/login', data)
  },
  signup (data) {
    return request.post('/employees/register', data)
  },
}

export default authApi
