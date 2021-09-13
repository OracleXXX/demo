import request from './adminRequest'

export const referralApi = {
  listReferralTag () {
    return request.get('/referralTags')
  },
  saveReferralTag (data) {
    return request.post('/admin/referralTags', data)
  },
  deleteReferralTag (id) {
    return request.delete('/admin/referralTags/' + id)
  },
}
export default referralApi
