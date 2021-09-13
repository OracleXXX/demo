import request from './adminRequest'

export const referralApi = {
  listReferral (params) {
    return request.get('/admin/referrals', { params: params })
  },
  getReferral (id) {
    return request.get('/admin/referrals/' + id)
  },
  saveReferral (data) {
    return request.post('/admin/referrals', data)
  },
  deleteReferral (id) {
    return request.delete('/admin/referrals/' + id)
  },
  updateReferral (id, data) {
    return request.put('/admin/referrals/' + id, data)
  },
}
export default referralApi
