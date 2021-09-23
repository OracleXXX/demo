import request from './adminRequest'

export const mentorExpertFieldApi = {
  listMentorExpertField () {
    return request.get('/mentorExpertFields')
  },
  getMentorExpertField (id) {
    return request.get('/mentorExpertFields/' + id)
  },
  saveMentorExpertField (data) {
    return request.post('/admin/mentorExpertFields', data)
  },
  updateMentorExpertField (id, data) {
    return request.put('/admin/mentorExpertFields/' + id, data)
  },
  deleteMentorExpertField (id) {
    return request.delete('/admin/mentorExpertFields/' + id)
  },
}
export default mentorExpertFieldApi
