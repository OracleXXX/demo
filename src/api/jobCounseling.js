import request from './adminRequest'

export const jobCounselingApi = {
  listJobCounseling (params) {
    return request.get('/admin/jobCounselings', { params: params })
  },
  getJobCounseling (id) {
    return request.get('/admin/jobCounselings/' + id)
  },
  saveJobCounseling (data) {
    return request.post('/admin/jobCounselings', data)
  },
  updateJobCounseling (id, data) {
    return request.put('/admin/jobCounselings/' + id, data)
  },
  deleteJobCounseling (id) {
    return request.delete('/admin/jobCounselings/' + id)
  },

}
export default jobCounselingApi
