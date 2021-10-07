<template>
  <div class="row">
    <div class="flex xs10 offset--xs1">

      <va-card :title="title">
        <div class="row">
          <div class="flex md4 sm6 xs12">
            <div class="d-flex justify--start">
              <va-button small  @click="$router.push({ name: 'listConsulting', params: {mentorUid: $route.params.uid}})">查看导师提供咨询</va-button>
            </div>
          </div>
          <div class="flex md4 sm6 xs12">
            <div class="d-flex justify--center">
              <va-button  small  @click="$router.push({ name: 'listOfferedCourse', params: {uid: $route.params.uid}})" >查看导师提供课程</va-button>
            </div>
          </div>
          <div class="flex md4 sm6 xs12">
            <div class="d-flex justify--end">
              <va-button  small>查看学员对导师评论</va-button>
            </div>
          </div>
        </div>
        <div class="row">
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.uid'
              label='用户uid'
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.nickName"
              label="姓名"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-select
              label="是否活跃"
              v-model="insertData.isActive"
              :options="isActiveOptions"
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <va-input
              v-model="insertData.info"
              label="关于我"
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
          <div class='flex md12 sm6 xs12'>
            <va-card title='配图'>
              <va-file-upload
                type='single'
                v-model='insertData.avatarArr'
                @input="uploadAvatar"
              />
            </va-card>
          </div>
          <div class="flex md3 sm6 xs12">
            <va-input
              v-model="insertData.mentorResumeUrl"
              label="简历地址"
            />
          </div>
          <div class="flex md3 sm6 xs12">
            <va-input
              label="社交帐户链接"
              v-model="insertData.socialMediaLink"
            />
          </div>

          <div class="flex md3 sm6 xs12">
            <va-input
              v-model="insertData.createdAt"
              label="申请成为导师时间"
            />
          </div>
          <div class="flex md3 sm6 xs12">
            <va-input
              label="职位"
              v-model="insertData.position"
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-select
              label="擅长领域"
              v-model="insertData.mentorExpertFieldIds"
              multiple
              :options="computedMentorExpertFields"
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-select
              label="所处行业"
              v-model="insertData.mentorIndustryIds"
              multiple
              :options="computedMentorIndustries"
            />
          </div>

        </div>

        <div class="row justify--center">
          <div class="flex md2 ">
            <va-button class="ma-0 row " color="success" slot="trigger" @click="clickSubmit" :disabled="!submitButtonStatus">
              保存
            </va-button>
          </div>
          <div class="flex md2">
            <va-button class="ma-0" color="danger" slot="trigger" @click="$router.push({ name: 'listMentor'})" :disabled="!submitButtonStatus">
              返回
            </va-button>
          </div>
        </div>
        <!--        <va-modal
          v-model="downgradeModal"
          title="升级成为导师"
          okText="提交"
          position="center"
          message="请再次确认是否要升级？"
          @ok="confirmDowngradeToCommonUser"
        />-->
      </va-card>
    </div>
  </div>
</template>

<script>

import 'vue-trix'
import { copyObject } from '@/utils/common'
import mentorExpertFieldApi from '@/api/mentorExpertField'
import mentorIndustryApi from '@/api/mentorIndustry'
import mentorApi from '@/api/mentor'
import uploadApi from '@/api/upload'
export default {
  data () {
    return {
      insertData: {
        uid: '',
        nickName: '',
        avatar: '',
        avatarArr: [],
        info: '',
        createdAt: '',
        mentorResumeUrl: '',
        position: '',
        socialMediaLink: '',
        isActive: null,
        sortNum: null,
        mentorExpertFieldIds: [],
        mentorIndustryIds: [],
      },
      downgradeModal: false,
      status: null,
      message: ['可以更改'],
      title: '新增用户',
      mentorIndustries: [],
      mentorExpertFields: [],
      isActiveOptions: ['是', '否'],
      submitButtonStatus: true,
    }
  },
  created () {
    this.getMentor()
    this.listMentorExpertField()
    this.listMentorIndustry()
  },
  computed: {
    computedMentorExpertFields () {
      return this.mentorExpertFields.map(x => {
        return x.name
      })
    },
    computedMentorIndustries () {
      return this.mentorIndustries.map(x => {
        return x.name
      })
    },
    flipMentorExpertFields () {
      const flipMentorExpertFields = {}
      this.mentorExpertFields.forEach(x => {
        flipMentorExpertFields[x.name] = x.id
      })
      return flipMentorExpertFields
    },
    flipMentorIndustries () {
      const flipMentorIndustries = {}
      this.mentorIndustries.forEach(x => {
        flipMentorIndustries[x.name] = x.id
      })
      return flipMentorIndustries
    },
  },
  methods: {
    getMentor () {
      const params = this.$route.params
      if (params.uid != null) {
        this.title = '查看导师： ' + this.insertData.nickName
        // 通过id获取详情
        mentorApi.getMentor(params.uid).then(response => {
          copyObject(response.mentor, this.insertData)
          // eslint-disable-next-line no-prototype-builtins
          if (response.mentor.hasOwnProperty('isActive')) {
            this.insertData.isActive = response.mentor.isActive ? '是' : '否'
          }
          // eslint-disable-next-line no-prototype-builtins
          if (response.hasOwnProperty('mentorExpertFields') && response.mentorExpertFields.length !== 0) {
            const that = this
            that.insertData.mentorExpertFieldIds = []
            response.mentorExpertFields.forEach(x => {
              that.insertData.mentorExpertFieldIds.push(x.name)
            })
          }
          // eslint-disable-next-line no-prototype-builtins
          if (response.hasOwnProperty('mentorIndustries') && response.mentorIndustries.length !== 0) {
            const that = this
            that.insertData.mentorIndustryIds = []
            response.mentorIndustries.forEach(x => {
              that.insertData.mentorIndustryIds.push(x.name)
            })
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
    listMentorExpertField () {
      mentorExpertFieldApi.listMentorExpertField().then(response => {
        this.mentorExpertFields = response.mentorExpertFields
      }).catch(error => {
        console.log(error)
      })
    },
    listMentorIndustry () {
      mentorIndustryApi.listMentorIndustry().then(response => {
        this.mentorIndustries = response.mentorIndustries
      }).catch(error => {
        console.log(error)
      })
    },
    resetStatus () {
      this.status = null
    },
    clickSubmit () {
      this.checkField()
      if (this.insertData.avatar.length === 0) {
        this.showToast('头像未上传，请请检查后重试！', {
          duration: 1000,
          icon: 'fa-warning',
          position: 'top-center',
          fullWidth: false,
        })
        return
      }
      this.changeButtonStatus(false)
      const data = {
        nickName: this.insertData.nickName,
        avatar: this.insertData.avatar,
        sortNum: this.insertData.sortNum,
        info: this.insertData.info,
        mentorResumeUrl: this.insertData.mentorResumeUrl,
        socialMediaLink: this.insertData.socialMediaLink,
        position: this.insertData.position,
        isActive: this.insertData.isActive === '是',
        mentorExpertFieldIds: this.insertData.mentorExpertFieldIds.map(name => {
          return this.flipMentorExpertFields[name]
        }),
        mentorIndustryIds: this.insertData.mentorIndustryIds.map(name => {
          return this.flipMentorIndustries[name]
        }),
      }
      if (this.status != null) {
        data.status = this.status
      }
      if (this.insertData.uid != null) {
        data.userUid = this.insertData.uid
        mentorApi.updateMentor(data.userUid, data).then(response => {
          if (response.success === true) {
            this.getMentor()
            this.changeButtonStatus(true)
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          console.log(error)
        })
      }
      this.resetStatus()
    },
    clickCancel () {
    },
    checkField () {
    },
    uploadAvatar () {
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
