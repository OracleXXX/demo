import request from './adminRequest'

export const mentorApi = {
  listMentor (params) {
    return request.get('/admin/mentors', { params: params })
  },
  getMentor (uid) {
    return request.get('/admin/mentors/' + uid)
  },
  updateMentor (uid, data) {
    return request.put('/admin/mentors/' + uid, data)
  },
  listOfferedCourse (params) {
    return request.get('/admin/mentors/courses/', { params: params })
  },
}
export default mentorApi
