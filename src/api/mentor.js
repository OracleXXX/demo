import request from './adminRequest'

export const mentorApi = {
  listMentor (params) {
    return request.get('/mentors', { params: params })
  },
  getMentor (uid) {
    return request.get('/mentors/' + uid)
  },
  updateMentor (data) {
    return request.put('/mentors/', data)
  },
  listOfferedCourse (params) {
    return request.get('/mentors/courses/', { params: params })
  },
}
export default mentorApi
