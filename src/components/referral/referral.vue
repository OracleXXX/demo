<template>
  <div class="row">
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
          <!--  排序  -->
          <template slot="sort" slot-scope="props">
            <va-input
              v-model="props.rowData.sortNum"
              type="number"
              :min="1"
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
      status: 0,
    }
  },
  computed: {
    fields () {
      return [
        {
          name: '__slot:imgUrl',
          width: '60px',
        }, {
          name: 'name',
          title: '内推公司',
          width: '20%',
        },
        {
          name: '__slot:sort',
          title: '排序',
          width: '20%',
        },
        {
          name: 'views',
          title: '访问量',
          width: '20%',
        },
        {
          name: 'status',
          title: '访问量',
          width: '15%',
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
        return item.name.toLowerCase().startsWith(this.name.toLowerCase())
      })
    },
  },
  created () {
    this.listReferral()
  },
  methods: {
    listReferral (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        status: this.status,
      }
      referralApi.listReferral(params).then(response => {
        this.referrals = response.referrals
        this.totalPages = response.pages.totalPage

        this.loading = false
      }).catch(error => alert(error))
    },
    confirmDelete () {
      if (this.deleteId === null) return
      referralApi.deleteReferral(this.deleteId).then(response => {
        if (response.success === true) {
          this.listReferral()
        }
      }).catch(error => alert(error))
    },
    search: debounce(function (name) {
      this.name = name
    }, 400),
    updateSortNum: function (params) {
      referralApi.updateReferral(params.id, params).then(response => {
        if (response.success === true) {
          this.listReferral()
          console.log(typeof params.sortNum)
        }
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
