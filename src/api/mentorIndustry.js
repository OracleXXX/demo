import request from './adminRequest'

export const mentorIndustryApi = {
  listMentorIndustry () {
    return request.get('/admin/mentorIndustries')
  },
  getMentorIndustry (id) {
    return request.get('/admin/mentorIndustries/' + id)
  },
  saveMentorIndustry (data) {
    return request.post('/admin/mentorIndustries', data)
  },
  updateMentorIndustry (id, data) {
    return request.put('/admin/mentorIndustries/' + id, data)
  },
  deleteMentorIndustry (id) {
    return request.delete('/admin/mentorIndustries/' + id)
  },
}
export default mentorIndustryApi
