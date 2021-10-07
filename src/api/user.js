import request from './adminRequest'

export const userApi = {
  listUser (params) {
    return request.get('/admin/users', { params: params })
  },
  getUser (uid) {
    return request.get('/admin/users/' + uid)
  },
  updateUser (uid, data) {
    return request.put('/admin/users/' + uid, data)
  },
}
export default userApi
