<template>
  <div class="row">
    <div class="flex xs10 offset--xs1">
      <va-card :title="title">
        <div class="row">
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.id'
              v-show="showId"
              label='id'
              disabled
            />
          </div>
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.uid'
              v-show="showUid"
              label='uid'
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.nickName"
              label="姓名"
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.resumeUrl"
              label="简历地址"
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              label="正在申请导师"
              v-model="insertData.applyToMentor"
              :options="applyToMentorOptions"
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              label="是否活跃"
              v-model="insertData.isActive"
              :options="isActiveOptions"
              disabled
            />
          </div>
          <div class='flex md12 sm6 xs12' v-show="insertData.avatar.length!==0">
            <va-card
              overlay
              :image='insertData.avatar'
              class="va-card-image"
              title="头像"
            >
            </va-card>
          </div>
          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.info"
              label="用户信息"
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-select
              label="用户类型"
              v-model="insertData.userType"
              :options="userTypeOptions"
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
import uploadApi from '../../api/upload'
import userApi from '../../api/user'
import { copyObject } from '@/utils/common'

export default {
  data () {
    return {
      insertData: {
        id: null,
        uid: '',
        nickName: '',
        info: '',
        avatar: '',
        avatarArr: [],
        resumeUrl: '',
        applyToMentor: null,
        userType: null,
        isActive: null,
        sortNum: null,
        expertFields: [],
      },
      message: ['可以更改'],
      error: {
        nickNameErrors: [],
        sortNumErrors: [],
      },
      showId: false,
      showUid: false,
      title: '新增用户',
      applyToMentorOptions: ['是', '否'],
      userTypeOptions: ['超管', '导师', '嘉宾', '普通用户'],
      isActiveOptions: ['是', '否'],
      submitButtonStatus: true,
    }
  },
  created () {
    const params = this.$route.params
    if (params.uid != null) {
      this.showId = true
      this.showUid = true
      this.title = '编辑用户'
      // 通过id获取详情
      userApi.getUser(params.uid).then(response => {
        copyObject(response.user, this.insertData)
        // eslint-disable-next-line no-prototype-builtins
        if (response.user.hasOwnProperty('applyToMentor')) {
          this.insertData.applyToMentor = response.user.applyToMentor ? '是' : '否'
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.user.hasOwnProperty('isActive')) {
          this.insertData.isActive = response.user.isActive ? '是' : '否'
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.user.hasOwnProperty('userType')) {
          switch (response.user.userType) {
            case 1:
              this.insertData.userType = '超管'
              break
            case 2:
              this.insertData.userType = '导师'
              break
            case 3:
              this.insertData.userType = '嘉宾'
              break
            default:
              this.insertData.userType = '普通用户'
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
      return !this.error.sortNumErrors.length
    },
  },
  methods: {
    clickSubmit () {
      this.checkField()
      if (!this.formReady) {
        return
      }
      this.changeButtonStatus(false)
      const data = {
        nickName: this.insertData.nickName,
        uid: this.insertData.uid,
        avatar: this.insertData.avatar,
        info: this.insertData.info,
        resumeUrl: this.insertData.resumeUrl,
        sortNum: this.insertData.sortNum !== null ? this.insertData.sortNum : 1,
      }
      data.applyToMentor = !(this.insertData.applyToMentor === null || this.insertData.applyToMentor === '否')
      data.isActive = !(this.insertData.isActive === null || this.insertData.isActive === '否')
      switch (this.insertData.userType) {
        case '超管':
          data.userType = 1
          break
        case '导师':
          data.userType = 2
          break
        case '嘉宾':
          data.userType = 3
          break
        case '普通用户':
          data.userType = 4
          break
        default:
          break
      }
      if (this.insertData.uid != null) {
        data.uid = this.insertData.uid
        userApi.updateUser(data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listUser' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          console.log(error)
        })
      }
    },
    clickCancel () {
    },
    checkField () {
      this.error.sortNumErrors = this.insertData.sortNum ? [] : ['sortNum is required']
    },
    uploadImage () {
      if (this.insertData.avatarArr.length === 0) return
      const formData = new FormData()
      formData.append('type', 'image')
      formData.append('file', this.insertData.avatarArr[0])
      uploadApi.uploadImage(formData).then(response => {
        this.insertData.avatar = response.url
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
