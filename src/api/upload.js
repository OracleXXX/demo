import request from './adminRequest'

const uploadApi = {
  uploadImage (data) {
    return request.post('/admin/file/upload', data)
  },
}

export default uploadApi
