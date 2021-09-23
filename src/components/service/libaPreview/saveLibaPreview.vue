<template>
  <div class="row">
    <div class="flex xs10 offset--xs1">
      <va-card :title="title">
        <div class="row">
          <div class='flex md6 sm6 xs12'>
            <va-input
              v-model='insertData.id'
              v-show="showId"
              label='id'
              disabled
            />
          </div>
          <div class='flex md6 sm6 xs12'>
            <va-input
              v-model='insertData.uid'
              v-show="showUid"
              label='uid'
              disabled
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.name"
              label="篱笆预告课名"
              removable
              :messages="message"
              :error="!!error.nameErrors.length"
              :error-messages="error.nameErrors"
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.category"
              label="课程类型/方向"
              removable
              :messages="message"
              :error="!!error.categoryErrors.length"
              :error-messages="error.categoryErrors"
            />
          </div>
          <div class='flex md12 sm6 xs12' v-show="insertData.imgUrl.length!==0">
            <va-card
              overlay
              :image='insertData.imgUrl'
              class="va-card-image"
            >
            </va-card>
          </div>
          <div class='flex md12 sm6 xs12'>
            <va-card title='课程图片'>
              <va-file-upload
                type='single'
                v-model='insertData.imgUrlArr'
                @input="uploadImage"
              />
            </va-card>
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.releaseTime"
              label="发布时间"
              removable
              :messages="message"
              :error="!!error.releaseTimeErrors.length"
              :error-messages="error.releaseTimeErrors"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-select
              label="状态"
              v-model="insertData.status"
              :options="statusOptions"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.sortNum"
              label="排序"
              placeholder="数字越小越靠前"
              removable
              type="number"
              :min="1"
              :messages="message"
            />
          </div>
        </div>
        <div class="flex md2 offset--md5">
          <va-button class="ma-0" color="primary" slot="trigger" @click="clickSubmit" :disabled="!submitButtonStatus">
            submit
          </va-button>
        </div>
      </va-card>
    </div>
  </div>
</template>

<script>

import 'vue-trix'
import uploadApi from '../../../api/upload'
import libaPreviewApi from '../../../api/libaPreview'
import { copyObject } from '@/utils/common'

export default {
  data () {
    return {
      insertData: {
        id: null,
        uid: '',
        name: '',
        category: '',
        releaseTime: '',
        imgUrl: '',
        imgUrlArr: [],
        status: null,
        sortNum: null,
      },
      message: ['Required field'],
      error: {
        nameErrors: [],
        descriptionErrors: [],
        releaseTimeErrors: [],
        categoryErrors: [],
        sortNumErrors: [],

      },
      showId: false,
      showUid: false,
      showViews: false,
      title: '新增篱笆预告',
      statusOptions: ['草稿中', '已发布', '已下架'],
      submitButtonStatus: true,
    }
  },
  created () {
    const params = this.$route.params
    if (params.id != null) {
      this.showId = true
      this.showUid = true
      this.showViews = true
      this.title = '编辑篱笆预告'
      // 通过id获取详情
      libaPreviewApi.getLibaPreview(params.id).then(response => {
        copyObject(response.libaPreview, this.insertData)
        // eslint-disable-next-line no-prototype-builtins
        if (response.libaPreview.hasOwnProperty('status')) {
          if (response.libaPreview.status === 0) {
            this.insertData.status = '草稿中'
          } else if (response.libaPreview.status === 1) {
            this.insertData.status = '已发布'
          } else {
            this.insertData.status = '已下架'
          }
        }
      }).catch(error => {
        this.showToast(error.msg, {
          duration: 1000,
          icon: 'fa-warning',
          position: 'top-center',
          fullWidth: false,
        })
      })
    }
  },
  computed: {
    formReady () {
      return !this.error.nameErrors.length &&
          !this.error.categoryErrors.length &&
          !this.error.releaseTimeErrors.length &&
          !this.error.sortNumErrors.length
    },
  },
  methods: {
    clickSubmit () {
      this.checkField()
      if (!this.formReady) {
        return
      }
      if (this.insertData.imgUrl.length === 0) {
        this.showToast('有图片未上传，请请检查后重试！', {
          duration: 1000,
          icon: 'fa-warning',
          position: 'top-center',
          fullWidth: false,
        })
        return
      }
      this.changeButtonStatus(false)
      const data = {
        name: this.insertData.name,
        uid: this.insertData.uid,
        views: this.insertData.views,
        imgUrl: this.insertData.imgUrl,
        category: this.insertData.category,
        releaseTime: this.insertData.releaseTime,
        sortNum: this.insertData.sortNum !== null ? this.insertData.sortNum : 1,
      }
      if (this.insertData.status === null || this.insertData.status === '草稿中') {
        data.status = 0
      } else if (this.insertData.status === '已发布') {
        data.status = 1
      } else {
        data.status = 2
      }
      if (this.insertData.id != null) {
        data.id = this.insertData.id
        libaPreviewApi.updateLibaPreview(data.id, data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listLibaPreview' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          console.log(error)
        })
      } else {
        libaPreviewApi.saveLibaPreview(data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listLibaPreview' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          this.showToast(error.msg, {
            duration: 1000,
            icon: 'fa-warning',
            position: 'top-center',
            fullWidth: false,
          })
        })
      }
    },
    clickCancel () {
    },
    checkField () {
      this.error.nameErrors = this.insertData.name ? [] : ['name is required']
      this.error.categoryErrors = this.insertData.category ? [] : ['category is required']
      this.error.releaseTimeErrors = this.insertData.releaseTime ? [] : ['releaseTime is required']
      this.error.sortNumErrors = this.insertData.sortNum ? [] : ['sortNum is required']
    },
    uploadImage () {
      if (this.insertData.imgUrlArr.length === 0) return
      const formData = new FormData()
      formData.append('type', 'image')
      formData.append('file', this.insertData.imgUrlArr[0])
      uploadApi.uploadImage(formData).then(response => {
        this.insertData.imgUrl = response.url
      })
    },
    changeButtonStatus (status) {
      this.submitButtonStatus = status
    },
  },
}

</script>

<style>
.va-card-image {
  height: 200px;
  width: 200px;
  border-radius: 5%;
  margin-bottom: 10px;
}
</style>
