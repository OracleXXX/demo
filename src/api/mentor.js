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
}
export default mentorApi
