import request from './adminRequest'

export const commentApi = {
  listComment (params) {
    return request.get('/admin/comments', { params: params })
  },
  getComment (uid) {
    return request.get('/admin/comments/' + uid)
  },
  deleteComment (uid) {
    return request.delete('/admin/comments/' + uid)
  },

}
export default commentApi
