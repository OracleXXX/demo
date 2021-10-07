<template>
  <div class="row">
    <div class="flex xs10 offset--xs1">
      <va-card :title="title">
        <div class="row">
          <div class='flex md12 sm6 xs12'>
            <va-input
              v-model='insertData.id'
              v-show="showId"
              label='id'
              disabled
            />
          </div>
          <div class='flex md12 sm6 xs12'>
            <va-input
              v-model='insertData.uid'
              v-show="showUid"
              label='uid'
              disabled
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <va-input
              v-model="insertData.topic"
              label="咨询话题"
              removable
              :messages="message"
              :error="!!error.topicErrors.length"
              :error-messages="error.topicErrors"
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <va-select
              label="导师"
              v-model="insertData.mentorUid"
              :options="computedMentors"
              :disabled="disableMentor"
            />
          </div>

          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.duration"
              label="咨询时长"
              removable
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.price"
              label="咨询价格"
              removable
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.createdAt"
              v-show="showCreatedAt"
              label="创建时间"
              disabled
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <vue-trix
              v-model="insertData.description"
              placeholder="话题详情"
            ></vue-trix>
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
import { copyObject } from '@/utils/common'
import consultingApi from '@/api/consulting'
import userApi from '@/api/user'
import mentorApi from '@/api/mentor'

export default {
  data () {
    return {
      insertData: {
        id: null,
        uid: null,
        topic: '',
        duration: '',
        price: '',
        description: '',
        status: null,
        sortNum: null,
        mentorUid: null,
        createdAt: '',
      },
      message: ['Required field'],
      referralTags: [],
      mentors: [],
      error: {
        topicErrors: [],
        durationErrors: [],
        priceErrors: [],
        statusErrors: [],
        sortNumErrors: [],
      },
      showId: false,
      showUid: false,
      showCreatedAt: false,
      disableMentor: false,
      title: '新增导师咨询',
      statusOptions: ['已发布', '已下架'],
      submitButtonStatus: true,

    }
  },
  created () {
    const params = this.$route.params
    if (params.uid != null) {
      this.showId = true
      this.showUid = true
      this.showCreatedAt = true
      this.disableMentor = true
      this.title = '编辑导师咨询'
      // 通过id获取详情
      consultingApi.getConsulting(params.uid).then(response => {
        copyObject(response.consulting, this.insertData)
        // eslint-disable-next-line no-prototype-builtins
        if (response.consulting.hasOwnProperty('status')) {
          if (response.consulting.status === 1) {
            this.insertData.status = '已发布'
          } else {
            this.insertData.status = '已下架'
          }
        }
        if (response.consulting.mentorUid != null) {
          userApi.getUser(response.consulting.mentorUid).then(response => {
            this.insertData.mentorUid = response.user.nickName + response.user.uid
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
    this.listMentor()
  },
  computed: {
    formReady () {
      return !this.error.topicErrors.length &&
          !this.error.priceErrors.length &&
          !this.error.statusErrors.length &&
          !this.error.durationErrors.length &&
          !this.error.sortNumErrors.length
    },
    computedMentors () {
      return this.mentors.map(x => {
        return x.nickName + x.uid
      })
    },
    flipMentors () {
      const flipMentors = {}
      this.mentors.forEach(x => {
        flipMentors[x.nickName + x.uid] = x.uid
      })
      return flipMentors
    },
  },
  methods: {
    listMentor () {
      const params = {
        pageNumber: 1,
        pageSize: 1000,
      }
      mentorApi.listMentor(params).then(response => {
        this.mentors = response.mentors
      }).catch(error => {
        console.log(error)
      })
    },
    clickSubmit () {
      this.checkField()
      if (!this.formReady) {
        return
      }
      this.changeButtonStatus(false)
      const data = {
        topic: this.insertData.topic,
        uid: this.insertData.uid,
        price: this.insertData.price,
        duration: this.insertData.duration,
        description: this.insertData.description,
        sortNum: this.insertData.sortNum !== null ? this.insertData.sortNum : 1,
      }
      if (this.insertData.status === '已发布') {
        data.status = 1
      } else if (this.insertData.status === '已下架') {
        data.status = 2
      } else {
        data.status = 0
      }

      if (this.insertData.uid != null) {
        data.uid = this.insertData.uid
        consultingApi.updateConsulting(data.uid, data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listConsulting' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          console.log(error)
        })
      } else {
        data.mentorUid = this.flipMentors[this.insertData.mentorUid]
        consultingApi.saveConsulting(data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listConsulting' })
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
      this.error.statusErrors = this.insertData.status ? [] : ['status is required']
      this.error.priceErrors = this.insertData.price ? [] : ['price is required']
      this.error.durationErrors = this.insertData.duration ? [] : ['duration is required']
      this.error.topicErrors = this.insertData.topic ? [] : ['topic is required']
      this.error.sortNumErrors = this.insertData.sortNum ? [] : ['sortNum is required']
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
