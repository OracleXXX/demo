<template>
  <div class="row">
    <!--  名企一对一标签  -->
    <div class="flex xs12">
      <va-card title="服务标签">
        <div class="row">
          <div class="flex xs12">
            <div class="row">
              <div class="flex xs12">
                <va-button
                  class="mb-2"
                  color="info"
                  v-on:click="handleTagIdChange(null)"
                >全部标签</va-button>
                <va-button
                  class="mb-2"
                  color="info"
                  :key="val.id" v-for="val in courseTags"
                  v-on:click="handleTagIdChange(val.id)"
                >{{ val.name }}</va-button>
              </div>
            </div>
          </div>
        </div>
      </va-card>
    </div>
    <!--  名企一对一列表  -->
    <div class="flex xs12">
      <va-card title="名企一对一">
        <div class="row align--center mb-1">
          <div class="flex xs12 sm6">
            <va-input
              class="ma-0"
              :value="name"
              placeholder="search by name"
              @input="search"
              removable
            >
              <va-icon name="fa fa-search" slot="prepend"/>
            </va-input>
          </div>

        </div>
        <div class="row align-center mb-1">

          <div class="flex xs12 sm2">
            <div class="d-flex justify--start">
              <va-button :color="computedColor(0)" small  v-on:click="handleStatusChange(0)" >草稿中</va-button>
            </div>
          </div>
          <div class="flex xs12 sm2">
            <div class="d-flex justify--center">
              <va-button :color="computedColor(1)" small v-on:click="handleStatusChange(1)">已发布</va-button>
            </div>
          </div>
          <div class="flex xs12 sm2">
            <div class="d-flex justify--end">
              <va-button :color="computedColor(2)" small v-on:click="handleStatusChange(2)">已下架</va-button>
            </div>
          </div>
          <div class="flex xs12 sm6">
            <div class="d-flex justify--end">
              <va-button color="info" small :to="{ name: 'saveEnterpriseToOne' }">新增名企一对一</va-button>
            </div>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listEnterpriseToOne"
          api-mode
        >
          <template slot="imgUrl" slot-scope="props">
            <img :src="props.rowData.imgUrl" class="data-table-server-pagination---avatar" alt="avatar">
          </template>

          <template slot="status" slot-scope="props">
            <va-badge :color=computeStatus(props.rowData.status).color>
              {{ computeStatus(props.rowData.status).text }}
            </va-badge>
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
              :to='{path:`updateEnterpriseToOne/${props.rowData.id}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteId=props.rowData.id"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除名企一对一"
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
import enterpriseToOneApi from '../../../api/enterpriseToOne'
import courseTagApi from '../../../api/courseTag'
import { copyObject } from '@/utils/common'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      enterpriseToOnes: [],
      name: '',
      loading: true,
      pageSize: 10,
      totalPages: 1,
      deleteModal: false,
      deleteId: null,
      status: 1,
      statusOptions: ['草稿中', '已发布', '已下架'],
      courseTags: [],
      tagId: null,
    }
  },
  computed: {
    fields () {
      return [
        {
          name: '__slot:imgUrl',
          title: '企业logo',
          width: '60px',
        },
        {
          name: '__slot:sort',
          title: '排序',
          width: '15%',
        },
        {
          name: '__slot:status',
          title: '发布状态',
          width: '15%',
        },
        {
          name: 'name',
          title: '企业名称',
          width: '15%',
        },
        {
          name: 'releaseTime',
          title: '发布时间',
          width: '15%',
        },
        {
          name: 'views',
          title: '访问量',
          width: '10%',
        },
        {
          name: '__slot:actions',
          width: '10%',
          dataClass: 'text-left',
        },
      ]
    },
    filteredData () {
      if (!this.name || this.name.length < 1) {
        return this.enterpriseToOnes
      }
      return this.enterpriseToOnes.filter(item => {
        return item.name.toLowerCase().includes(this.name.toLowerCase())
      })
    },
  },
  created () {
    this.listCourseTag()
    this.listEnterpriseToOne()
  },
  methods: {
    listEnterpriseToOne (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        status: this.status,
        tagId: this.tagId,
      }
      enterpriseToOneApi.listEnterpriseToOne(params).then(response => {
        this.enterpriseToOnes = response.enterpriseToOnes
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    listCourseTag () {
      courseTagApi.listCourseTag().then(response => {
        this.courseTags = response.courseTags
      }).catch(error => {
        console.log(error)
      })
    },
    handleStatusChange (status) {
      this.status = status
      this.listEnterpriseToOne()
    },
    handleTagIdChange (tagId) {
      this.tagId = tagId
      this.listEnterpriseToOne()
    },
    confirmDelete () {
      if (this.deleteId === null) return
      enterpriseToOneApi.deleteEnterpriseToOne(this.deleteId).then(response => {
        if (response.success === true) {
          this.listEnterpriseToOne(1, this.status)
        }
      }).catch(error => alert(error))
    },
    search: debounce(function (name) {
      this.name = name
    }, 400),
    updateSortNum: function (params) {
      const data = {
        name: '',
        imgUrl: '',
        releaseTime: '',
        willRewards: [],
        views: null,
        description: '',
        status: null,
      }
      enterpriseToOneApi.getEnterpriseToOne(params.id).then(response => {
        copyObject(response.enterpriseToOne, data)
        data.sortNum = params.sortNum
        enterpriseToOneApi.updateEnterpriseToOne(params.id, data).then(response => {
          if (response.success === true) {
            this.listEnterpriseToOne(1, this.status)
          }
        })
      }).catch(error => alert(error))
    },
    computedColor: function (status) {
      return this.status === status ? 'info' : 'danger'
    },
    computeStatus: function (status) {
      const data = {
        color: 'secondary',
        text: '已发布',
      }
      if (status === 0) {
        data.text = '草稿中'
      }
      if (status === 2) {
        data.text = '已下架'
      }
      return data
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
