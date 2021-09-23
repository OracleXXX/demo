import request from './adminRequest'

export const mentorInfoApi = {
  listMentorInfo (params) {
    return request.get('/admin/mentorInfos', { params: params })
  },
  getMentorInfo (uid) {
    return request.get('/admin/mentorInfos/' + uid)
  },
  updateMentorInfo (uid, data) {
    return request.put('/admin/mentorInfos/' + uid, data)
  },
}
export default mentorInfoApi
