import request from './adminRequest'

export const referralApi = {
  listReferralTag () {
    return request.get('/admin/referralTags')
  },
  getReferralTag (id) {
    return request.get('/admin/referralTags/' + id)
  },
  saveReferralTag (data) {
    return request.post('/admin/referralTags', data)
  },
  updateReferralTag (id, data) {
    return request.put('/admin/referralTags/' + id, data)
  },
  deleteReferralTag (id) {
    return request.delete('/admin/referralTags/' + id)
  },
}
export default referralApi
