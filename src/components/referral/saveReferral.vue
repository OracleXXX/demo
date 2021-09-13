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

          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.name"
              label="内推公司"
              removable
              :messages="message"
              :error="!!error.nameErrors.length"
              :error-messages="error.nameErrors"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-select
              label="篱笆合作企业"
              v-model="insertData.isOfficial"
              :options="isOfficialOptions"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-select
              label="内推标签"
              v-model="insertData.referralTagIds"
              multiple
              :options="computedTags"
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
          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.position"
              label="职位"
              removable
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.location"
              label="工作地点"
              removable
            />
          </div>

          <div class="flex md12 sm6 xs12">
            <vue-trix
              v-model="insertData.description"
              placeholder="工作描述"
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
import uploadApi from '../../api/upload'
import referralApi from '../../api/referral'
import { copyObject } from '@/utils/common'
import referralTagApi from '@/api/referralTag'

export default {
  data () {
    return {
      insertData: {
        id: null,
        uid: '',
        name: '',
        imgUrl: '',
        imgUrlArr: [],
        position: '',
        location: '',
        views: null,
        description: '',
        status: null,
        sortNum: null,
        isOfficial: null,
        referralTagIds: [],
      },
      message: ['Required field'],
      referralTags: [],
      error: {
        nameErrors: [],
        descriptionErrors: [],
        positionErrors: [],
        locationErrors: [],
        sortNumErrors: [],
      },
      showId: false,
      showUid: false,
      showViews: false,
      title: '新增内推',
      statusOptions: ['草稿中', '已发布', '已下架'],
      isOfficialOptions: ['是', '否'],
      submitButtonStatus: true,
    }
  },
  created () {
    const params = this.$route.params
    if (params.id != null) {
      this.showId = true
      this.showUid = true
      this.showViews = true
      this.title = '编辑内推'
      // 通过id获取详情
      referralApi.getReferral(params.id).then(response => {
        copyObject(response.referral, this.insertData)
        // eslint-disable-next-line no-prototype-builtins
        if (response.referral.hasOwnProperty('status')) {
          if (response.referral.status === 0) {
            this.insertData.status = '草稿中'
          } else if (response.referral.status === 1) {
            this.insertData.status = '已发布'
          } else {
            this.insertData.status = '已下架'
          }
        }
        // eslint-disable-next-line no-prototype-builtins
        if (!response.referral.hasOwnProperty('isOfficial') || response.referral.isOfficial === false) {
          this.insertData.isOfficial = '否'
        } else {
          this.insertData.isOfficial = '是'
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.hasOwnProperty('referralTags') && response.referralTags.length !== 0) {
          const that = this
          that.insertData.referralTagIds = []
          response.referralTags.forEach(x => {
            that.insertData.referralTagIds.push(x.name)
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
    this.listReferralTag()
  },
  computed: {
    computedTags () {
      return this.referralTags.map(x => {
        return x.name
      })
    },
    formReady () {
      return !this.error.nameErrors.length &&
          !this.error.descriptionErrors.length &&
          !this.error.locationErrors.length &&
          !this.error.positionErrors.length &&
          !this.error.sortNumErrors.length
    },
    flipTags () {
      const flipTags = {}
      this.referralTags.forEach(x => {
        flipTags[x.name] = x.id
      })
      return flipTags
    },
  },
  methods: {
    listReferralTag () {
      referralTagApi.listReferralTag().then(response => {
        this.referralTags = response.referralTags
      }).catch(error => {
        console.log(error)
      })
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
        position: this.insertData.position,
        location: this.insertData.location,
        description: this.insertData.description,
        sortNum: this.insertData.sortNum !== null ? this.insertData.sortNum : 1,
        referralTagIds: this.insertData.referralTagIds.map(tagName => {
          return this.flipTags[tagName]
        }),
      }
      data.isOfficial = !(this.insertData.isOfficial === null || this.insertData.isOfficial === '否')
      if (this.insertData.status === null || this.insertData.status === '草稿中') {
        data.status = 0
      } else if (this.insertData.status === '已发布') {
        data.status = 1
      } else {
        data.status = 2
      }

      if (this.insertData.id != null) {
        data.id = this.insertData.id
        referralApi.updateReferral(data.id, data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listReferral' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          console.log(error)
        })
      } else {
        referralApi.saveReferral(data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listReferral' })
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
      this.error.descriptionErrors = this.insertData.description ? [] : ['description is required']
      this.error.locationErrors = this.insertData.location ? [] : ['location is required']
      this.error.positionErrors = this.insertData.position ? [] : ['position is required']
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
