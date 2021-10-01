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
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.views'
              v-show="showViews"
              label='views'
              disabled
            />
          </div>

          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.name"
              label="名企一对一公司"
              removable
              :messages="message"
              :error="!!error.nameErrors.length"
              :error-messages="error.nameErrors"
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-select
              label="名企一对一标签"
              v-model="insertData.courseTagIds"
              multiple
              :options="computedTags"
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <va-select
              label="导师"
              v-model="insertData.mentorUids"
              multiple
              :options="computedMentors"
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
            <va-card title='公司logo'>
              <va-file-upload
                type='single'
                v-model='insertData.imgUrlArr'
                @input="uploadImage"
              />
            </va-card>
          </div>
          <div class="flex md12 sm6 xs12">
            <va-tree-category isOpen label="你将收获">
              <va-tree-node
                v-for="reward in insertData.willRewards"
                :key="reward.id"
              >
                <div class="flex row align--center">
                  <va-input v-model="reward.reward" removable class="mb-0"/>
                  <va-icon
                    name="ion ion-md-close"
                    color="info"
                    class="ml-2 pa-1 shrink" d
                    style="cursor: pointer;"
                    @click.native="removeReward(reward)"
                  />
                </div>
              </va-tree-node>
              <va-tree-node>
                <va-button class="mb-2" @click="addReward()">
                  新增收获
                </va-button>
              </va-tree-node>
            </va-tree-category>
          </div>
          <div class="flex md12 sm6 xs12">
            <vue-trix
              v-model="insertData.description"
              placeholder="项目描述"
            ></vue-trix>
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
import enterpriseToOneApi from '../../../api/enterpriseToOne'
import { copyObject } from '@/utils/common'
import courseTagApi from '@/api/courseTag'
import mentorApi from '@/api/mentor'

export default {
  data () {
    return {
      insertData: {
        id: null,
        uid: '',
        name: '',
        imgUrl: '',
        imgUrlArr: [],
        releaseTime: '',
        willRewards: [],
        views: null,
        description: '',
        status: null,
        sortNum: null,
        isOfficial: null,
        courseTagIds: [],
        mentorUids: [],
      },
      message: ['Required field'],
      courseTags: [],
      mentors: [],
      error: {
        nameErrors: [],
        sortNumErrors: [],
        releaseTimeErrors: [],
      },
      showId: false,
      showUid: false,
      showViews: false,
      title: '新增名企一对一',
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
      this.title = '编辑名企一对一'
      // 通过id获取详情
      enterpriseToOneApi.getEnterpriseToOne(params.id).then(response => {
        copyObject(response.enterpriseToOne, this.insertData)
        // eslint-disable-next-line no-prototype-builtins
        if (response.enterpriseToOne.hasOwnProperty('status')) {
          if (response.enterpriseToOne.status === 0) {
            this.insertData.status = '草稿中'
          } else if (response.enterpriseToOne.status === 1) {
            this.insertData.status = '已发布'
          } else {
            this.insertData.status = '已下架'
          }
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.hasOwnProperty('courseTags') && response.courseTags.length !== 0) {
          const that = this
          that.insertData.courseTagIds = []
          response.courseTags.forEach(x => {
            that.insertData.courseTagIds.push(x.name)
          })
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.enterpriseToOne.hasOwnProperty('willRewards') && response.enterpriseToOne.willRewards.length !== 0) {
          const that = this
          this.insertData.willRewards = []
          response.enterpriseToOne.willRewards.forEach(x => {
            that.insertData.willRewards.push({
              id: Math.floor(Math.random() * 100000),
              reward: x,
            })
          })
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.hasOwnProperty('mentors') && response.mentors.length !== 0) {
          const that = this
          that.insertData.mentorUids = []
          response.mentors.forEach(x => {
            that.insertData.mentorUids.push(x.nickName + x.uid)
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
    this.listCourseTag()
    this.listMentor()
  },
  computed: {
    computedTags () {
      return this.courseTags.map(x => {
        return x.name
      })
    },
    formReady () {
      return !this.error.nameErrors.length &&
          !this.error.sortNumErrors.length &&
          !this.error.releaseTimeErrors.length
    },
    flipTags () {
      const flipTags = {}
      this.courseTags.forEach(x => {
        flipTags[x.name] = x.id
      })
      return flipTags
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
    listCourseTag () {
      courseTagApi.listCourseTag().then(response => {
        this.courseTags = response.courseTags
      }).catch(error => {
        console.log(error)
      })
    },
    addReward () {
      this.insertData.willRewards.push({
        id: Math.floor(Math.random() * 100000),
        reward: '你将收获',
      })
    },
    removeReward (reward) {
      this.insertData.willRewards = this.insertData.willRewards.filter(x => x !== reward)
    },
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
        releaseTime: this.insertData.releaseTime,
        description: this.insertData.description,
        sortNum: this.insertData.sortNum !== null ? this.insertData.sortNum : 1,
        willRewards: this.insertData.willRewards.map(x => {
          delete x.id
          return x.reward
        }),
        courseTagIds: this.insertData.courseTagIds.map(tagName => {
          return this.flipTags[tagName]
        }),
        mentorUids: this.insertData.mentorUids.map(nickNameWithUid => {
          return this.flipMentors[nickNameWithUid]
        }),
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
        enterpriseToOneApi.updateEnterpriseToOne(data.id, data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listEnterpriseToOne' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          console.log(error)
        })
      } else {
        enterpriseToOneApi.saveEnterpriseToOne(data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listEnterpriseToOne' })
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
      this.error.sortNumErrors = this.insertData.sortNum ? [] : ['sortNum is required']
      this.error.releaseTimeErrors = this.insertData.releaseTime ? [] : ['releaseTime is required']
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
