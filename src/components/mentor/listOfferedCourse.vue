<template>
  <div class="row">
    <!--  导师提供课程列表  -->
    <div class="flex xs12">
      <va-card title="导师提供课程">
        <va-data-table
          :fields="fields"
          :data="filteredData"
          :loading="loading"
          :totalPages="totalPages"
          @page-selected="listOfferedCourse"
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
              :to='{path:`updateConsulting/${props.rowData.id}`}'/>
          </template>
        </va-data-table>

      </va-card>
    </div>
  </div>
</template>

<script>

import debounce from 'lodash/debounce'

import mentorApi from '@/api/mentor'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      offeredCourses: [],
      name: '',
      loading: true,
      pageSize: 1000,
      totalPages: 1,
      deleteModal: false,
      deleteId: null,
      statusOptions: [],
    }
  },
  computed: {
    fields () {
      return [
        {
          name: 'name',
          title: '课程名字',
          width: '15%',
        },
        {
          name: 'serviceType',
          title: '课程类型',
          width: '15%',
        },
        {
          name: 'releaseTime',
          title: '开班时间',
          width: '15%',
        },
        {
          name: 'status',
          title: '状态',
          width: '15%',
        },
        {
          name: '__slot:actions',
          width: '15%',
          dataClass: 'text-left',
        },
      ]
    },
    filteredData () {
      if (!this.name || this.name.length < 1) {
        return this.offeredCourses
      }
      return this.offeredCourses.filter(item => {
        return item.name.toLowerCase().includes(this.name.toLowerCase())
      })
    },

  },
  created () {
    this.listOfferedCourse()
  },
  methods: {
    listOfferedCourse (pageNumber = 1) {
      this.loading = true
      const params = {
        mentorUid: this.$route.params.uid,
      }
      mentorApi.listOfferedCourse(params).then(response => {
        this.offeredCourses = response.offeredCourses
        this.loading = false
      }).catch(error => alert(error))
    },
    search: debounce(function (name) {
      this.name = name
    }, 400),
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
