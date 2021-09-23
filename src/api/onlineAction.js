import request from './adminRequest'

export const onlineActionApi = {
  listOnlineAction (params) {
    return request.get('/admin/onlineActions', { params: params })
  },
  getOnlineAction (id) {
    return request.get('/admin/onlineActions/' + id)
  },
  saveOnlineAction (data) {
    return request.post('/admin/onlineActions', data)
  },
  updateOnlineAction (id, data) {
    return request.put('/admin/onlineActions/' + id, data)
  },
  deleteOnlineAction (id) {
    return request.delete('/admin/onlineActions/' + id)
  },

}
export default onlineActionApi
