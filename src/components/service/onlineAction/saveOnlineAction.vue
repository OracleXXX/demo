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
              v-show="showId"
              label='uid'
              disabled
            />
          </div>
          <div class='flex md4 sm6 xs12'>
            <va-input
              v-model='insertData.views'
              v-show="showId"
              label='views'
              disabled
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.name"
              label="课程名称"
              removable
              :messages="message"
              :error="!!error.nameErrors.length"
              :error-messages="error.nameErrors"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.intendedFor"
              label="适用人群"
              removable
              :messages="message"
              :error="!!error.intendedForErrors.length"
              :error-messages="error.intendedForErrors"
            />
          </div>
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.projectDuration"
              label="项目时长"
              removable
              :messages="message"
              :error="!!error.projectDurationErrors.length"
              :error-messages="error.projectDurationErrors"
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-input
              v-model="insertData.learnedSkills"
              label="你将学习的技能"
              removable
              placeholder="请输入以逗号分割的技能"
              :messages="message"
              :error="!!error.leanedSkillsErrors.length"
              :error-messages="error.leanedSkillsErrors"
            />
          </div>
          <div class="flex md6 sm6 xs12">
            <va-select
              label="服务标签"
              v-model="insertData.courseTagNames"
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
          <div class='flex md4 sm6 xs12' v-show="insertData.imgUrl.length!==0">
            <va-card
              overlay
              :image='insertData.imgUrl'
              class="va-card-image"
            >
            </va-card>
          </div>
          <div class='flex md12 sm6 xs12'>
            <va-card title='课程封面图'>
              <va-file-upload
                type='single'
                v-model='insertData.image'
                @input="uploadOnlineActionImage"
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
            <va-input
              v-model="insertData.shortDescription"
              type="textarea"
              label="课程简短描述"
              maxlength="255"
              @input="shortDescriptionDescInput"
              removable
              :messages="shortDescriptionRemnantMessage"
              :error="!!error.shortDescriptionErrors.length"
              :error-messages="error.shortDescriptionErrors"
            ></va-input>
          </div>
          <div class="flex md12 sm6 xs12">
            <va-input
              v-model="insertData.description"
              type="textarea"
              label="课程介绍"
              maxlength="400"
              @input="descriptionDescInput"
              removable
              :messages="descriptionRemnantMessage"
              :error="!!error.descriptionErrors.length"
              :error-messages="error.descriptionErrors"
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <va-input
              v-model="insertData.outline"
              type="textarea"
              label="课程大纲"
              maxlength="400"
              @input="outlineDescInput"
              removable
              :messages="outlineRemantMessage"
              :error="!!error.outlineErrors.length"
              :error-messages="error.outlineErrors"
            />
          </div>
          <div class="flex md12 sm6 xs12">
            <va-tree-category isOpen label="课程大纲列表">
              <va-tree-node
                v-for="course in insertData.courses"
                :key="course.id"
              >
                <div class="flex row align--center">
                  <div class="flex md2 sm6 xs12">
                    <va-input v-model="course.serial" label="序号" removable class="mb-0"/>
                  </div>
                  <div class="flex md3 sm6 xs12">
                    <va-input v-model="course.name" label="标题" removable class="mb-0"/>
                  </div>
                  <div class="flex md3 sm6 xs12">
                    <va-input v-model="course.inspectionMethod" label="考察方式" removable class="mb-0"/>
                  </div>
                  <div class="flex md3 sm6 xs12">
                    <va-input v-model="course.teachingDuration" label="授课周期" removable class="mb-0"/>
                  </div>
                  <va-icon
                    name="ion ion-md-close"
                    color="info"
                    class="ml-2 pa-1 shrink"
                    style="cursor: pointer;"
                    @click.native="removeCourse(course)"
                  />
                </div>
              </va-tree-node>
              <va-tree-node>
                <va-button class="mb-2" @click="addCourse()">
                  新增课程
                </va-button>
              </va-tree-node>
            </va-tree-category>
          </div>
          <!--          <div class="flex md6 sm6 xs12">
            <va-select
              label="课程导师"
              v-model="insertData.teachers"
              multiple
              :options="computedTeachers"
            />
          </div>-->
          <div class="flex md4 sm6 xs12">
            <va-input
              v-model="insertData.releaseTime"
              label="发布时间"
              removable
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
              :messages="message"
              :error="!!error.sortNumErrors.length"
              :error-messages="error.sortNumErrors"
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

import courseTagApi from '../../../api/courseTag'
// import teacherApi from '../../../api/teacher'
import onlineActionApi from '../../../api/onlineAction'
import uploadApi from '../../../api/upload'
import { copyObject } from '@/utils/common'
import mentorApi from '@/api/mentor'

export default {
  data () {
    return {
      insertData: {
        id: null,
        uid: '',
        image: [],
        imgUrl: '',
        name: '',
        intendedFor: '',
        projectDuration: '',
        learnedSkills: '',
        willRewards: [],
        description: '',
        shortDescription: '',
        outline: '',
        courses: [],
        courseTagNames: [],
        sortNum: null,
        releaseTime: '',
        status: null,
        views: null,
        mentorUids: [],
      },
      message: ['Required field '],
      courseTags: [],
      mentors: [],
      error: {
        nameErrors: [],
        intendedForErrors: [],
        projectDurationErrors: [],
        leanedSkillsErrors: [],
        descriptionErrors: [],
        shortDescriptionErrors: [],
        outlineErrors: [],
        sortNumErrors: [],
        releaseTimeError: [],
      },
      showId: false,
      statusOptions: ['草稿中', '已发布', '已下架'],
      submitButtonStatus: true,
      title: '新增在线项目实战',
      remnant255: '/255',
      remnant400: '/400',
      descriptionRemnantMessage: [],
      shortDescriptionRemnantMessage: [],
      outlineRemantMessage: [],
    }
  },
  computed: {
    formReady () {
      return !this.error.nameErrors.length &&
          !this.error.intendedForErrors.length &&
          !this.error.projectDurationErrors.length &&
          !this.error.descriptionErrors.length &&
          !this.error.shortDescriptionErrors.length &&
          !this.error.outlineErrors.length &&
          !this.error.sortNumErrors.length &&
          !this.error.releaseTimeError.length
    },
    computedTags () {
      return this.courseTags.map(x => {
        return x.name
      })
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
  created () {
    const params = this.$route.params
    console.log(params)
    if (params.id != null) {
      this.showId = true
      this.title = '编辑在线项目实战'
      // 通过id获取详情
      onlineActionApi.getOnlineAction(params.id).then(response => {
        copyObject(response.onlineAction, this.insertData)
        // eslint-disable-next-line no-prototype-builtins
        if (response.onlineAction.hasOwnProperty('learnedSkills') && response.onlineAction.learnedSkills.length !== 0) {
          this.insertData.learnedSkills = response.onlineAction.learnedSkills.join(',')
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.hasOwnProperty('courseTags') && response.courseTags.length !== 0) {
          const that = this
          that.insertData.courseTagNames = []
          response.courseTags.forEach(x => {
            that.insertData.courseTagNames.push(x.name)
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
        // eslint-disable-next-line no-prototype-builtins
        if (response.onlineAction.hasOwnProperty('willRewards') && response.onlineAction.willRewards.length !== 0) {
          const that = this
          this.insertData.willRewards = []
          response.onlineAction.willRewards.forEach(x => {
            that.insertData.willRewards.push({
              id: Math.floor(Math.random() * 100000),
              reward: x,
            })
          })
        }
        // eslint-disable-next-line no-prototype-builtins
        if (response.onlineAction.hasOwnProperty('status')) {
          if (response.onlineAction.status === 0) {
            this.insertData.status = '草稿中'
          } else if (response.onlineAction.status === 1) {
            this.insertData.status = '已发布'
          } else {
            this.insertData.status = '已下架'
          }
        }
        this.descriptionDescInput()
        this.shortDescriptionDescInput()
        this.outlineDescInput()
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
  methods: {
    listCourseTag () {
      courseTagApi.listCourseTag().then(response => {
        this.courseTags = response.courseTags
      }).catch(error => {
        console.log(error)
      })
    },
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
    addReward () {
      this.insertData.willRewards.push({
        id: Math.floor(Math.random() * 100000),
        reward: '你将收获',
      })
    },
    removeReward (reward) {
      this.insertData.willRewards = this.insertData.willRewards.filter(x => x !== reward)
    },
    addCourse () {
      this.insertData.courses.push({
        id: Math.floor(Math.random() * 100000),
        serial: 1,
        name: '课程标题',
        inspectionMethod: '考察方式',
        teachingDuration: '授课周期',
      })
    },
    removeCourse (course) {
      this.insertData.courses = this.insertData.courses.filter(x => x !== course)
    },
    clickSubmit () {
      console.log('sub')
      this.checkField()
      console.log('checkField')
      if (!this.formReady) {
        return
      }
      console.log('formReady')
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
        serviceId: this.insertData.serviceId,
        imgUrl: this.insertData.imgUrl,
        name: this.insertData.name,
        intendedFor: this.insertData.intendedFor,
        projectDuration: this.insertData.projectDuration,
        description: this.insertData.description,
        shortDescription: this.insertData.shortDescription,
        outline: this.insertData.outline,
        releaseTime: this.insertData.releaseTime,
        views: this.insertData.views,
        courseTagIds: this.insertData.courseTagNames.map(courseTag => {
          return this.flipTags[courseTag]
        }),
        mentorUids: this.insertData.mentorUids.map(nickNameWithUid => {
          return this.flipMentors[nickNameWithUid]
        }),
        willRewards: this.insertData.willRewards.map(x => {
          delete x.id
          return x.reward
        }),
        learnedSkills: this.insertData.learnedSkills.split(','),
        courses: this.insertData.courses.map(x => {
          delete x.id
          return x
        }),
        sortNum: this.insertData.sortNum,
      }
      if (this.insertData.status === null || this.insertData.status === '草稿中') {
        data.status = 0
      } else if (this.insertData.status === '已发布') {
        data.status = 1
      } else {
        data.status = 2
      }
      if (this.insertData.id !== null) {
        data.id = this.insertData.id
        onlineActionApi.updateOnlineAction(this.insertData.id, data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listOnlineAction' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          alert(error)
        })
      } else {
        onlineActionApi.saveOnlineAction(data).then(response => {
          if (response.success === true) {
            this.$router.push({ name: 'listOnlineAction' })
          }
        }).catch(error => {
          this.changeButtonStatus(true)
          alert(error)
        })
      }
    },
    clickCancel () {

    },
    uploadOnlineActionImage () {
      if (this.insertData.image.length === 0) return
      const formData = new FormData()
      formData.append('type', 'IMAGE')
      formData.append('file', this.insertData.image[0])
      uploadApi.uploadImage(formData).then(response => {
        console.log(response)
        this.insertData.imgUrl = response.url
      })
    },
    checkField () {
      this.error.nameErrors = this.insertData.name ? [] : ['name is required']
      this.error.intendedForErrors = this.insertData.intendedFor ? [] : ['intendedFor is required']
      this.error.projectDurationErrors = this.insertData.projectDuration ? [] : ['projectDuration is required']
      this.error.leanedSkillsErrors = this.insertData.learnedSkills ? [] : ['learnedSkills is required']
      this.error.descriptionErrors = this.insertData.description ? [] : ['description is required']
      this.error.shortDescriptionErrors = this.insertData.shortDescription ? [] : ['shortDescription is required']
      this.error.outlineErrors = this.insertData.outline ? [] : ['outline is required']
      this.error.sortNumErrors = this.insertData.sortNum ? [] : ['sortNum is required']
      this.error.releaseTimeError = this.insertData.releaseTime ? [] : ['releaseTime is required']
    },
    shortDescriptionDescInput () { this.shortDescriptionRemnantMessage = [this.message[0] + (255 - this.insertData.shortDescription.length).toString() + '/255'] },
    descriptionDescInput () { this.descriptionRemnantMessage = [this.message[0] + (400 - this.insertData.description.length).toString() + '/400'] },
    outlineDescInput () { this.outlineRemantMessage = [this.message[0] + (400 - this.insertData.outline.length).toString() + '/400'] },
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
