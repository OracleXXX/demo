<template>
  <div class="row">
    <div class="flex xs10 offset--xs1">
      <va-card :title="title">
        <div class="row">
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.id'
              label='id'
              disabled
            />
          </div>
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.userUid'
              label='用户uid'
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
              v-model="insertData.mentorResumeUrl"
              label="简历地址"
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              label="社交帐户链接"
              v-model="insertData.socialMediaLink"
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              label="职位"
              v-model="insertData.position"
              disabled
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
          <div class='flex md12 sm6 xs12' v-show="insertData.avatar.length!==0">
            <va-card
              overlay
              :image='insertData.avatar'
              class="va-card-image"
              title="头像"
            >
            </va-card>
          </div>
        </div>
        <div class="row justify--center">
          <div class="flex md2 ">
            <va-button class="ma-0 row " color="success" slot="trigger" @click="saveModal=true" :disabled="!submitButtonStatus">
              保存
            </va-button>
          </div>
          <div class="flex md2">
            <va-button class="ma-0" color="primary" slot="trigger" @click="upgradeModal=true" :disabled="!submitButtonStatus">
              审核通过
            </va-button>
          </div>
          <div class="flex md2">
            <va-button class="ma-0" color="danger" slot="trigger" @click="$router.push({ name: 'listMentorApplication' })" :disabled="!submitButtonStatus">
              返回
            </va-button>
          </div>
        </div>
        <va-modal
          v-model="upgradeModal"
          title="升级成为导师"
          okText="提交"
          position="center"
          message="请再次确认是否要升级？"
          @ok="confirmUpgradeToMentor"
        />
        <va-modal
          v-model="saveModal"
          title="确定保存"
          okText="提交"
          position="center"
          message="请再次确认是否要保存？"
          @ok="confirmSubmit"
        />
      </va-card>
    </div>
  </div>
</template>

<script>

import 'vue-trix'
import mentorInfoApi from '../../api/mentorInfo'
import { copyObject } from '@/utils/common'
import mentorExpertFieldApi from '@/api/mentorExpertField'
import mentorIndustryApi from '@/api/mentorIndustry'
export default {
  data () {
    return {
      insertData: {
        id: null,
        userUid: '',
        nickName: '',
        avatar: '',
        mentorResumeUrl: '',
        position: '',
        socialMediaLink: '',
        mentorExpertFieldIds: [],
        mentorIndustryIds: [],
      },
      upgradeModal: false,
      saveModal: false,
      status: null,
      message: ['可以更改'],
      title: '新增用户',
      mentorIndustries: [],
      mentorExpertFields: [],
      submitButtonStatus: true,
    }
  },
  created () {
    this.getMentorInfo()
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
    getMentorInfo () {
      const params = this.$route.params
      if (params.uid != null) {
        this.title = '查看导师： ' + this.insertData.nickName
        // 通过id获取详情
        mentorInfoApi.getMentorInfo(params.uid).then(response => {
          copyObject(response.mentorInfo, this.insertData)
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
    confirmUpgradeToMentor () {
      this.status = 1
      this.clickSubmit()
      this.$router.push({ name: 'listMentorApplication' })
    },
    confirmSubmit () {
      this.clickSubmit()
    },
    resetStatus () {
      this.status = null
    },
    clickSubmit () {
      this.checkField()

      this.changeButtonStatus(false)
      const data = {
        mentorResumeUrl: this.insertData.mentorResumeUrl,
        socialMediaLink: this.insertData.socialMediaLink,
        position: this.insertData.position,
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
      if (this.insertData.userUid != null) {
        data.userUid = this.insertData.userUid
        mentorInfoApi.updateMentorInfo(data.userUid, data).then(response => {
          if (response.success === true) {
            this.getMentorInfo()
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
