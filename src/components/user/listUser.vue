<template>
  <div class="row">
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
        <div class="row align-center mb-1">
          <div class="flex xs12 sm2">
            <div class="d-flex justify--start">
              <va-button :color="computedColor(null)" small  v-on:click="handleUserTypeChange(null)" >全部</va-button>
            </div>
          </div>
          <div class="flex xs12 sm2">
            <div class="d-flex justify--start">
              <va-button :color="computedColor(1)" small  v-on:click="handleUserTypeChange(1)" >超管</va-button>
            </div>
          </div>
          <div class="flex xs12 sm2">
            <div class="d-flex justify--center">
              <va-button :color="computedColor(2)" small v-on:click="handleUserTypeChange(2)">导师</va-button>
            </div>
          </div>
          <div class="flex xs12 sm2">
            <div class="d-flex justify--end">
              <va-button :color="computedColor(3)" small v-on:click="handleUserTypeChange(3)">嘉宾</va-button>
            </div>
          </div>
          <div class="flex xs12 sm2">
            <div class="d-flex justify--end">
              <va-button :color="computedColor(4)" small v-on:click="handleUserTypeChange(4)">普通用户</va-button>
            </div>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="users"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listUser"
          api-mode
        >
          <template slot="avatar" slot-scope="props">
            <img :src="props.rowData.avatar" class="data-table-server-pagination---avatar" alt="avatar">
          </template>

          <template slot="userType" slot-scope="props">
            <va-badge :color=computeUserTypeColor(props.rowData.userType).color>
              {{ computeUserTypeColor(props.rowData.userType).text }}
            </va-badge>
          </template>
          <template slot="actions" slot-scope="props">
            <va-button flat small color="gray" icon="fa fa-pencil"
              :to='{path:`updateUser/${props.rowData.uid}`}'/>
          </template>
        </va-data-table>

      </va-card>
    </div>
  </div>
</template>

<script>

import debounce from 'lodash/debounce'
import userApi from '../../api/user'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      users: [],
      nickName: null,
      loading: true,
      pageSize: 10,
      totalPages: 1,
      userType: null,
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
          name: '__slot:userType',
          title: '用户类型',
          width: '15%',
        },
        {
          name: 'createdAt',
          title: '创建时间',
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
    this.listUser()
  },
  methods: {
    listUser (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        userType: this.userType,
        name: this.nickName,
      }
      userApi.listUser(params).then(response => {
        this.users = response.users
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    handleUserTypeChange (userType) {
      this.userType = userType
      this.listUser()
    },
    search: debounce(function (nickName) {
      this.nickName = nickName
      if (this.nickName === '') { this.nickName = null }
      this.listUser()
    }, 400),
    computedColor: function (userType) {
      return this.userType === userType ? 'info' : 'danger'
    },
    computeUserTypeColor: function (userType) {
      const data = {
        color: 'secondary',
        text: '全部',
      }
      if (userType === 1) {
        data.text = '超管'
        data.color = 'info'
      }
      if (userType === 2) {
        data.text = '导师'
        data.color = 'success'
      }
      if (userType === 3) {
        data.text = '嘉宾'
        data.color = 'red'
      }
      if (userType === 4) {
        data.text = '普通用户'
        data.color = 'black'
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
