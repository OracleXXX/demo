import request from './adminRequest'

export const enterpriseToOneApi = {
  listEnterpriseToOne (params) {
    return request.get('/admin/enterpriseToOnes', { params: params })
  },
  getEnterpriseToOne (id) {
    return request.get('/admin/enterpriseToOnes/' + id)
  },
  saveEnterpriseToOne (data) {
    return request.post('/admin/enterpriseToOnes', data)
  },
  updateEnterpriseToOne (id, data) {
    return request.put('/admin/enterpriseToOnes/' + id, data)
  },
  deleteEnterpriseToOne (id) {
    return request.delete('/admin/enterpriseToOnes/' + id)
  },

}
export default enterpriseToOneApi
