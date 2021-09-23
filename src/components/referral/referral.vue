<template>
  <div class="row">
    <!--  内推标签  -->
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
                  :key="val.id" v-for="val in referralTags"
                  v-on:click="handleTagIdChange(val.id)"
                >{{ val.name }}</va-button>
              </div>
            </div>
          </div>
        </div>
      </va-card>
    </div>
    <!--  内推列表  -->
    <div class="flex xs12">
      <va-card title="内推">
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
              <va-button color="info" small :to="{ name: 'saveReferral' }">新增内推</va-button>
            </div>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listReferral"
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
          <template slot="isOfficial" slot-scope="props">
            <va-badge :color=computeIsOfficial(props.rowData.isOfficial).color>
              {{ computeIsOfficial(props.rowData.isOfficial).text }}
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
              :to='{path:`updateReferral/${props.rowData.id}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteId=props.rowData.id"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除内推"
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
import referralApi from '../../api/referral'
import referralTagApi from '../../api/referralTag'
import { copyObject } from '@/utils/common'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      referrals: [],
      name: '',
      loading: true,
      pageSize: 10,
      totalPages: 1,
      deleteModal: false,
      deleteId: null,
      status: 1,
      isOfficial: false,
      statusOptions: ['草稿中', '已发布', '已下架'],
      referralTags: [],
      tagId: null,
    }
  },
  computed: {
    fields () {
      return [
        {
          name: '__slot:imgUrl',
          title: '内推公司logo',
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
          width: '20%',
        },
        {
          name: 'name',
          title: '内推公司',
          width: '15%',
        },

        {
          name: 'views',
          title: '访问量',
          width: '10%',
        },
        {
          name: '__slot:isOfficial',
          title: '篱笆合作企业',
          width: '20%',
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
        return this.referrals
      }
      return this.referrals.filter(item => {
        return item.name.toLowerCase().includes(this.name.toLowerCase())
      })
    },
  },
  created () {
    this.listReferralTag()
    this.listReferral()
  },
  methods: {
    listReferral (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        status: this.status,
        tagId: this.tagId,
      }
      referralApi.listReferral(params).then(response => {
        this.referrals = response.referrals
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    listReferralTag () {
      referralTagApi.listReferralTag().then(response => {
        this.referralTags = response.referralTags
      }).catch(error => {
        console.log(error)
      })
    },
    handleStatusChange (status) {
      this.status = status
      this.listReferral()
    },
    handleTagIdChange (tagId) {
      this.tagId = tagId
      this.listReferral()
    },
    confirmDelete () {
      if (this.deleteId === null) return
      referralApi.deleteReferral(this.deleteId).then(response => {
        if (response.success === true) {
          this.listReferral(1, this.status)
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
        position: '',
        location: '',
        views: null,
        description: '',
        status: null,
        isOfficial: null,
      }
      referralApi.getReferral(params.id).then(response => {
        copyObject(response.referral, data)
        data.sortNum = params.sortNum
        referralApi.updateReferral(params.id, data).then(response => {
          if (response.success === true) {
            this.listReferral(1, this.status)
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
    computeIsOfficial: function (isOfficial) {
      const data = {
        color: 'danger',
        text: '其他',
      }
      if (isOfficial === true) {
        data.color = 'info'
        data.text = '篱笆合作企业'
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
