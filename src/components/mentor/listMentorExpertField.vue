<template>
  <div class="row">
    <!--  擅长领域标签列表  -->
    <div class="flex xs12">
      <va-card title="擅长领域标签">
        <div class="row align--center mb-1">
        </div>
        <div class="row align-center mb-1">
          <div class="flex xs12 sm12">
            <div class="d-flex justify--end">
              <va-button color="info" small :to="{ name: 'saveMentorExpertField' }">新增擅长领域标签</va-button>
            </div>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listMentorExpertField"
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
              :to='{path:`updateMentorExpertField/${props.rowData.id}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteId=props.rowData.id"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除擅长领域标签"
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
import mentorExpertFieldApi from '../../api/mentorExpertField'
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
      mentorExpertFields: [],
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
          title: '擅长领域标签',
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
        return this.mentorExpertFields
      }
      return this.mentorExpertFields.filter(item => {
        return item.name.toLowerCase().includes(this.name.toLowerCase())
      })
    },
  },
  created () {
    this.listMentorExpertField()
  },
  methods: {
    listMentorExpertField () {
      mentorExpertFieldApi.listMentorExpertField().then(response => {
        this.mentorExpertFields = response.mentorExpertFields
        this.loading = false
      }).catch(error => {
        console.log(error)
      })
    },
    confirmDelete () {
      if (this.deleteId === null) return
      mentorExpertFieldApi.deleteMentorExpertField(this.deleteId).then(response => {
        if (response.success === true) {
          this.listMentorExpertField(1, this.status)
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
      mentorExpertFieldApi.getMentorExpertField(params.id).then(response => {
        copyObject(response.mentorExpertField, data)
        data.sortNum = params.sortNum
        mentorExpertFieldApi.updateMentorExpertField(params.id, data).then(response => {
          if (response.success === true) {
            this.listMentorExpertField()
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
