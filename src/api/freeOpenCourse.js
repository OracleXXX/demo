import request from './adminRequest'

export const freeOpenCourseApi = {
  listFreeOpenCourse (params) {
    return request.get('/admin/freeOpenCourses', { params: params })
  },
  getFreeOpenCourse (id) {
    return request.get('/admin/freeOpenCourses/' + id)
  },
  saveFreeOpenCourse (data) {
    return request.post('/admin/freeOpenCourses', data)
  },
  updateFreeOpenCourse (id, data) {
    return request.put('/admin/freeOpenCourses/' + id, data)
  },
  deleteFreeOpenCourse (id) {
    return request.delete('/admin/freeOpenCourses/' + id)
  },

}
export default freeOpenCourseApi
