<template>
  <div class="row">
    <!--  擅长领域标签  -->
    <div class="flex xs12">
      <va-card title="擅长领域标签">
        <div class="row">
          <div class="flex xs12">
            <div class="row">
              <div class="flex xs12">
                <va-button
                  class="mb-2"
                  color="info"
                  v-on:click="handleMentorExpertFieldIdChange(null)"
                >全部标签</va-button>
                <va-button
                  class="mb-2"
                  color="info"
                  :key="val.id" v-for="val in mentorExpertFields"
                  v-on:click="handleMentorExpertFieldIdChange(val.id)"
                >{{ val.name }}</va-button>
              </div>
            </div>
          </div>
        </div>
      </va-card>
    </div>
    <!--  用户列表  -->
    <div class="flex xs12">
      <va-card title="用户">
        <div class="row align--center mb-1">
          <div class="flex xs12 sm6">
            <va-input
              class="ma-0"
              :value="nickName"
              placeholder="search by nickName"
              @input="search"
              removable
            >
              <va-icon name="fa fa-search" slot="prepend"/>
            </va-input>
          </div>

        </div>
        <va-data-table
          :fields="fields"
          :data="mentors"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listMentor"
          api-mode
        >
          <template slot="avatar" slot-scope="props">
            <img :src="props.rowData.avatar" class="data-table-server-pagination---avatar" alt="avatar">
          </template>

          <template slot="isActive" slot-scope="props">
            <va-badge :color=computeIsActiveColor(props.rowData.isActive).color>
              {{ computeIsActiveColor(props.rowData.isActive).text }}
            </va-badge>
          </template>
          <template slot="actions" slot-scope="props">
            <va-button flat small color="gray" icon="fa fa-pencil"
              :to='{path:`updateMentor/${props.rowData.uid}`}'/>
          </template>
        </va-data-table>

      </va-card>
    </div>
  </div>
</template>

<script>

import debounce from 'lodash/debounce'
import mentorApi from '../../api/mentor'
import mentorExpertFieldApi from '@/api/mentorExpertField'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      mentors: [],
      nickName: null,
      loading: true,
      pageSize: 10,
      totalPages: 1,
      mentorExpertFields: [],
      ExpertFieldId: null,
    }
  },
  computed: {
    fields () {
      return [
        {
          name: '__slot:avatar',
          title: '头像',
          width: '60px',
        },
        {
          name: 'nickName',
          title: '用户名字',
          width: '20%',
        },
        {
          name: 'uid',
          title: 'uid',
          width: '20%',
        },
        {
          name: '__slot:isActive',
          title: '活跃状态',
          width: '15%',
        },
        {
          name: 'position',
          title: '职位',
          width: '15%',
        },
        {
          name: 'sortNum',
          title: '排序',
          width: '10%',
        },
        {
          name: '__slot:actions',
          width: '10%',
          dataClass: 'text-left',
        },
      ]
    },
  },
  created () {
    this.listMentor()
    this.listMentorExpertField()
  },
  methods: {
    listMentor (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        name: this.nickName,
        ExpertFieldId: this.ExpertFieldId,
      }
      mentorApi.listMentor(params).then(response => {
        this.mentors = response.mentors
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    listMentorExpertField () {
      mentorExpertFieldApi.listMentorExpertField().then(response => {
        this.mentorExpertFields = response.mentorExpertFields
      }).catch(error => {
        console.log(error)
      })
    },
    handleMentorExpertFieldIdChange (id) {
      this.ExpertFieldId = id
      this.listMentor()
    },

    search: debounce(function (nickName) {
      this.nickName = nickName
      if (this.nickName === '') { this.nickName = null }
      this.listMentor()
    }, 400),
    computedColor: function (isActive) {
      return this.isActive === isActive ? 'info' : 'danger'
    },
    computeIsActiveColor: function (isActive) {
      const data = {
        color: 'success',
        text: '活跃',
      }
      if (!isActive) {
        data.text = '不活跃'
        data.color = 'danger'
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
