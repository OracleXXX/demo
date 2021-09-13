import request from './adminRequest'

export const courseApi = {
  listCourseTag () {
    return request.get('/courseTags')
  },
  saveCourseTag (data) {
    return request.post('/admin/courseTags', data)
  },
  deleteCourseTag (id) {
    return request.delete('/admin/courseTags/' + id)
  },
}
export default courseApi
