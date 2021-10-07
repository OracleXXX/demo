import request from './adminRequest'

export const mentorExpertFieldApi = {
  listMentorExpertField () {
    return request.get('/admin/mentorExpertFields')
  },
  getMentorExpertField (id) {
    return request.get('/admin/mentorExpertFields/' + id)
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
