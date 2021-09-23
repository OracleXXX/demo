import request from './adminRequest'

export const lectureApi = {
  listLecture (params) {
    return request.get('/admin/lectures', { params: params })
  },
  getLecture (id) {
    return request.get('/admin/lectures/' + id)
  },
  saveLecture (data) {
    return request.post('/admin/lectures', data)
  },
  updateLecture (id, data) {
    return request.put('/admin/lectures/' + id, data)
  },
  deleteLecture (id) {
    return request.delete('/admin/lectures/' + id)
  },

}
export default lectureApi
