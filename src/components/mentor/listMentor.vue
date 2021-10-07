<template>
  <div class="row">
    <!--  擅长领域标签  -->
    <div class="flex xs12">
      <va-card title="所处行业标签">
        <div class="row">
          <div class="flex xs12">
            <div class="row">
              <div class="flex xs12">
                <va-button
                  class="mb-2"
                  color="info"
                  v-on:click="handleMentorIndustryIdChange(null)"
                >全部标签</va-button>
                <va-button
                  class="mb-2"
                  color="info"
                  :key="val.id" v-for="val in mentorIndustries"
                  v-on:click="handleMentorIndustryIdChange(val.id)"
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

          <template slot="isActive" slot-scope="props">
            <va-badge :color=computeIsActiveColor(props.rowData.isActive).color>
              {{ computeIsActiveColor(props.rowData.isActive).text }}
            </va-badge>
          </template>
          <template slot="actions" slot-scope="props">
            <va-button flat small color="gray" icon="fa fa-pencil"
              :to='{path:`getMentor/${props.rowData.uid}`}'/>
          </template>
        </va-data-table>

      </va-card>
    </div>
  </div>
</template>

<script>

import debounce from 'lodash/debounce'
import mentorApi from '../../api/mentor'
import mentorInfoApi from '@/api/mentorInfo'
import mentorIndustryApi from '@/api/mentorIndustry'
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
      mentorIndustries: [],
      industryId: null,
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
          name: '__slot:sort',
          title: '排序',
          width: '15%',
        },
        {
          name: 'nickName',
          title: '用户名字',
          width: '15%',
        },
        {
          name: 'uid',
          title: 'uid',
          width: '15%',
        },
        {
          name: '__slot:isActive',
          title: '活跃状态',
          width: '10%',
        },
        {
          name: 'position',
          title: '职位',
          width: '10%',
        },
        {
          name: 'createdAt',
          title: '申请成为导师时间',
          width: '15%',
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
    this.listMentorIndustry()
  },
  methods: {
    listMentor (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        name: this.nickName,
        industryId: this.industryId,
      }
      mentorApi.listMentor(params).then(response => {
        this.mentors = response.mentors
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    listMentorIndustry () {
      mentorIndustryApi.listMentorIndustry().then(response => {
        this.mentorIndustries = response.mentorIndustries
      }).catch(error => {
        console.log(error)
      })
    },
    handleMentorIndustryIdChange (id) {
      this.industryId = id
      this.listMentor()
    },

    search: debounce(function (nickName) {
      this.nickName = nickName
      if (this.nickName === '') { this.nickName = null }
      this.listMentor()
    }, 400),
    updateSortNum: function (params) {
      if (params.sortNum === null) {
        return
      }
      const data = {
        userUid: params.uid,
        sortNum: params.sortNum,
      }
      mentorInfoApi.updateMentorInfo(params.uid, data).then(response => {
        if (response.success === true) {
          this.listMentor()
        }
      }).catch(error => alert(error))
    },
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
