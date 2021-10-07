import request from './adminRequest'

export const consultingApi = {
  listConsulting (params) {
    return request.get('/admin/consultings', { params: params })
  },
  getConsulting (uid) {
    return request.get('/admin/consultings/' + uid)
  },
  saveConsulting (data) {
    return request.post('/admin/consultings', data)
  },
  updateConsulting (uid, data) {
    return request.put('/admin/consultings/' + uid, data)
  },
  deleteConsulting (uid) {
    return request.delete('/admin/consultings/' + uid)
  },

}
export default consultingApi
