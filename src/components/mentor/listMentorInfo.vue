<template>
  <div class="row">
    <!--  用户列表  -->
    <div class="flex xs12">
      <va-card title="导师申请表">
        <va-data-table
          :fields="fields"
          :data="mentorInfos"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listMentorInfo"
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
            <va-button flat small color="gray" icon="fa fa-eye"
              :to='{path:`getMentorInfo/${props.rowData.userUid}`}'/>
          </template>
        </va-data-table>

      </va-card>
    </div>
  </div>
</template>

<script>

import debounce from 'lodash/debounce'
import mentorInfoApi from '../../api/mentorInfo'
import mentorExpertFieldApi from '@/api/mentorExpertField'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      mentorInfos: [],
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
          name: 'userUid',
          title: '用户uid',
          width: '20%',
        },
        {
          name: 'socialMediaLink',
          title: '社交账号主页',
          width: '15%',
        },
        {
          name: 'position',
          title: '职位',
          width: '15%',
        },
        {
          name: '__slot:actions',
          title: '查看详情',
          width: '10%',
          dataClass: 'text-left',
        },
      ]
    },
  },
  created () {
    this.listMentorInfo()
    // this.listMentorExpertField()
  },
  methods: {
    listMentorInfo (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        status: 0,
      }
      mentorInfoApi.listMentorInfo(params).then(response => {
        this.mentorInfos = response.mentorInfos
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
      this.listMentorInfo()
    },

    search: debounce(function (nickName) {
      this.nickName = nickName
      if (this.nickName === '') { this.nickName = null }
      this.listMentorInfo()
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
