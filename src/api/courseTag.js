import request from './adminRequest'

export const courseApi = {
  listCourseTag () {
    return request.get('/courseTags')
  },
  getCourseTag (id) {
    return request.get('/courseTags/' + id)
  },
  saveCourseTag (data) {
    return request.post('/admin/courseTags', data)
  },
  updateCourseTag (id, data) {
    return request.put('/admin/courseTags/' + id, data)
  },
  deleteCourseTag (id) {
    return request.delete('/admin/courseTags/' + id)
  },
}
export default courseApi
