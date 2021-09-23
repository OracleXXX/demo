<template>
  <div class="row">
    <!--  篱笆预告列表  -->
    <div class="flex xs12">
      <va-card title="篱笆预告">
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
              <va-button color="info" small :to="{ name: 'saveLibaPreview' }">新增篱笆预告</va-button>
            </div>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listLibaPreview"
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
              :to='{path:`updateLibaPreview/${props.rowData.id}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteId=props.rowData.id"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除篱笆预告"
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
import libaPreviewApi from '../../../api/libaPreview'
import { copyObject } from '@/utils/common'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      libaPreviews: [],
      name: '',
      loading: true,
      pageSize: 10,
      totalPages: 1,
      deleteModal: false,
      deleteId: null,
      status: 1,
      isOfficial: false,
      statusOptions: ['草稿中', '已发布', '已下架'],
    }
  },
  computed: {
    fields () {
      return [
        {
          name: '__slot:imgUrl',
          title: '篱笆预告图片',
          width: '60px',
        },
        {
          name: '__slot:sort',
          title: '排序',
          width: '14%',
        },
        {
          name: '__slot:status',
          title: '发布状态',
          width: '14%',
        },
        {
          name: 'name',
          title: '课名',
          width: '14%',
        },
        {
          name: 'category',
          title: '课程类型/方向',
          width: '14%',
        },
        {
          name: 'releaseTime',
          title: '发布时间',
          width: '14%',
        },
        {
          name: '__slot:actions',
          width: '14%',
          dataClass: 'text-left',
        },
      ]
    },
    filteredData () {
      if (!this.name || this.name.length < 1) {
        return this.libaPreviews
      }
      return this.libaPreviews.filter(item => {
        return item.name.toLowerCase().includes(this.name.toLowerCase())
      })
    },
  },
  created () {
    this.listLibaPreview()
  },
  methods: {
    listLibaPreview (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        status: this.status,
        tagId: this.tagId,
      }
      libaPreviewApi.listLibaPreview(params).then(response => {
        this.libaPreviews = response.libaPreviews
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    handleStatusChange (status) {
      this.status = status
      this.listLibaPreview()
    },
    confirmDelete () {
      if (this.deleteId === null) return
      libaPreviewApi.deleteLibaPreview(this.deleteId).then(response => {
        if (response.success === true) {
          this.listLibaPreview(1, this.status)
        }
      }).catch(error => alert(error))
    },
    search: debounce(function (name) {
      this.name = name
    }, 400),
    updateSortNum: function (params) {
      const data = {
        name: '',
        category: '',
        releaseTime: '',
        imgUrl: '',
        imgUrlArr: [],
        status: null,
        sortNum: null,
      }
      libaPreviewApi.getLibaPreview(params.id).then(response => {
        copyObject(response.libaPreview, data)
        data.sortNum = params.sortNum
        libaPreviewApi.updateLibaPreview(params.id, data).then(response => {
          if (response.success === true) {
            this.listLibaPreview(1, this.status)
            console.log(typeof params.sortNum)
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
