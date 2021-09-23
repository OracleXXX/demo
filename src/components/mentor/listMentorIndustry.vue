<template>
  <div class="row">
    <!--  导师所处行业标签列表  -->
    <div class="flex xs12">
      <va-card title="导师所处行业标签">
        <div class="row align--center mb-1">
        </div>
        <div class="row align-center mb-1">
          <div class="flex xs12 sm12">
            <div class="d-flex justify--end">
              <va-button color="info" small :to="{ name: 'saveMentorIndustry' }">新增导师所处行业标签</va-button>
            </div>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listMentorIndustry"
          api-mode
        >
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
              :to='{path:`updateMentorIndustry/${props.rowData.id}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteId=props.rowData.id"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除导师所处行业标签"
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
import mentorIndustryApi from '../../api/mentorIndustry'
import { copyObject } from '@/utils/common'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      name: '',
      loading: true,
      pageSize: 10,
      totalPages: 1,
      deleteModal: false,
      deleteId: null,
      mentorIndustries: [],
    }
  },
  computed: {
    fields () {
      return [
        {
          name: 'id',
          title: 'id',
          width: '25%',
        },
        {
          name: '__slot:sort',
          title: '排序',
          width: '25%',
        },
        {
          name: 'name',
          title: '导师所处行业标签',
          width: '25%',
        },
        {
          name: '__slot:actions',
          width: '25%',
          dataClass: 'text-left',
        },
      ]
    },
    filteredData () {
      if (!this.name || this.name.length < 1) {
        return this.mentorIndustries
      }
      return this.mentorIndustries.filter(item => {
        return item.name.toLowerCase().includes(this.name.toLowerCase())
      })
    },
  },
  created () {
    this.listMentorIndustry()
  },
  methods: {
    listMentorIndustry () {
      mentorIndustryApi.listMentorIndustry().then(response => {
        this.mentorIndustries = response.mentorIndustries
        this.loading = false
      }).catch(error => {
        console.log(error)
      })
    },
    confirmDelete () {
      if (this.deleteId === null) return
      mentorIndustryApi.deleteMentorIndustry(this.deleteId).then(response => {
        if (response.success === true) {
          this.listMentorIndustry(1, this.status)
        }
      }).catch(error => alert(error))
    },
    search: debounce(function (name) {
      this.name = name
    }, 400),
    updateSortNum: function (params) {
      const data = {
        name: '',
      }
      mentorIndustryApi.getMentorIndustry(params.id).then(response => {
        copyObject(response.mentorIndustry, data)
        data.sortNum = params.sortNum
        mentorIndustryApi.updateMentorIndustry(params.id, data).then(response => {
          if (response.success === true) {
            this.listMentorIndustry()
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
