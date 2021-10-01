<template>
  <div class="row">
    <!--  导师咨询列表  -->
    <div class="flex xs12">
      <va-card title="导师咨询">
        <div class="row align--center mb-1">
          <div class="flex xs12 sm6">
            <va-input
              class="ma-0"
              :value="topic"
              placeholder="search by topic"
              @input="search"
              removable
            >
              <va-icon name="fa fa-search" slot="prepend"/>
            </va-input>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listConsulting"
          api-mode
        >
          <!--          <div class="row align-center mb-1">
            <div class="flex xs12 sm6">
              <div class="d-flex justify&#45;&#45;end">
                <va-select
                  label="按导师查找"
                  v-model="insertData.referralTagIds"
                  multiple
                  :options="mentorOptions"
                />
              </div>
            </div>
          </div>-->
          <!-- 导师名字 -->
          <template slot="mentorName" slot-scope="props">
            <va-button flat small :to='{path:`/admin/mentors/getMentor/${props.rowData.mentorUid}`}'>
              {{ props.rowData.mentorBasicInfo.nickName }}
            </va-button>
          </template>
          <!--  排序  -->
          <template slot="sort" slot-scope="props">
            <va-input
              v-model="props.rowData.sortNum"
              type="number"
              :min="1"
              v-bind:style="{marginTop: '1rem', width: '50%'}"
            >
              <va-button slot="append" icon="ion-md-checkmark ion" color="info" small @click="updateSortNum(props.rowData)">
              </va-button>
            </va-input>
          </template>
          <template slot="actions" slot-scope="props">
            <va-button flat small color="gray" icon="fa fa-pencil"
              :to='{path:`updateConsulting/${props.rowData.id}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteId=props.rowData.id"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除导师咨询"
          okText="提交"
          position="center"
          message="请再次确认是否要删除？"
          @ok="confirmDelete"
        />

      </va-card>
    </div>
  </div>
</template>

<script>

import debounce from 'lodash/debounce'
import { copyObject } from '@/utils/common'
import consultingApi from '@/api/consulting'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      consultings: [],
      topic: '',
      loading: true,
      pageSize: 10,
      totalPages: 1,
      deleteModal: false,
      deleteId: null,
      mentorUid: null,
      mentorOptions: [],
    }
  },
  computed: {
    fields () {
      return [
        {
          name: '__slot:sort',
          title: '排序',
          width: '15%',
        },
        {
          name: '__slot:mentorName',
          title: '导师',
          width: '10%',
        },
        {
          name: 'topic',
          title: '咨询标题',
          width: '15%',
        },
        {
          name: 'description',
          title: '咨询详情',
          width: '30%',
        },
        {
          name: 'duration',
          title: '咨询时长',
          width: '5%',
        },
        {
          name: 'price',
          title: '咨询价格',
          width: '5%',
        },
        {
          name: 'views',
          title: '报名数',
          width: '5%',
        },
        {
          name: '__slot:actions',
          width: '10%',
          dataClass: 'text-left',
        },
      ]
    },
    filteredData () {
      if (!this.topic || this.topic.length < 1) {
        return this.consultings
      }
      return this.consultings.filter(item => {
        return item.topic.toLowerCase().includes(this.topic.toLowerCase())
      })
    },

  },
  created () {
    this.listConsulting()
  },
  methods: {
    listConsulting (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
      }
      consultingApi.listConsulting(params).then(response => {
        this.consultings = response.consultings
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    confirmDelete () {
      if (this.deleteId === null) return
      consultingApi.deleteConsulting(this.deleteId).then(response => {
        if (response.success === true) {
          this.listConsulting()
        }
      }).catch(error => alert(error))
    },
    search: debounce(function (topic) {
      this.topic = topic
    }, 400),
    updateSortNum: function (params) {
      const data = {
        topic: '',
        duration: '',
        description: '',
        price: [],
        views: null,
        status: null,
        mentorUid: '',
      }
      consultingApi.getConsulting(params.uid).then(response => {
        copyObject(response.consulting, data)
        data.sortNum = params.sortNum
        consultingApi.updateConsulting(params.uid, data).then(response => {
          if (response.success === true) {
            this.listConsulting()
          }
        })
      }).catch(error => alert(error))
    },
  },
}

</script>
<style lang="scss">
.data-table-server-pagination---avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}
</style>
