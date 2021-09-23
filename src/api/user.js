import request from './adminRequest'

export const userApi = {
  listUser (params) {
    return request.get('/admin/users', { params: params })
  },
  getUser (uid) {
    return request.get('/admin/users/' + uid)
  },
  updateUser (data) {
    return request.put('/admin/users/', data)
  },
}
export default userApi
