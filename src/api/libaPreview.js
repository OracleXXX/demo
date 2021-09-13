import request from './adminRequest'

export const libaPreviewApi = {
  listLibaPreview (params) {
    return request.get('/admin/libaPreviews', { params: params })
  },
  getLibaPreview (id) {
    return request.get('/admin/libaPreviews/' + id)
  },
  saveLibaPreview (data) {
    return request.post('/admin/libaPreviews', data)
  },
  updateLibaPreview (id, data) {
    return request.put('/admin/libaPreviews/' + id, data)
  },
  deleteLibaPreview (id) {
    return request.delete('/admin/libaPreviews/' + id)
  },

}
export default libaPreviewApi
