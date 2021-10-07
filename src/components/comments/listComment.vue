<template>
  <div class="row">
    <!--  评论列表  -->
    <div class="flex xs12">
      <va-card title="评论">
        <div class="row align--center mb-1">
          <div class="flex xs12 sm6">
            <va-input
              class="ma-0"
              :value="content"
              placeholder="search by 评论内容"
              @input="search"
              removable
            >
              <va-icon name="fa fa-search" slot="prepend"/>
            </va-input>
          </div>
        </div>
        <va-data-table
          :fields="fields"
          :data="comments"
          :loading="loading"
          :totalPages="totalPages"
          class="force-wrap"
          @page-selected="listComment"
          api-mode
        >
          <template slot="actions" slot-scope="props">
            <va-button flat small color="gray" icon="fa fa-eye"
              :to='{path:`getComment/${props.rowData.uid}`}'/>
            <va-button flat small color="gray" icon="fa fa-trash"
              @click="deleteModal = true;deleteUid=props.rowData.uid"/>
          </template>
        </va-data-table>

        <va-modal
          v-model="deleteModal"
          title="删除评论"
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
import commentApi from '@/api/comment'
export default {
  data () {
    return {
      message: ['Required field'],
      // serviceId: 3,
      comments: [],
      content: '',
      fromUid: this.$route.query.fromUid,
      toUid: this.$route.query.toUid,
      loading: true,
      pageSize: 10,
      totalPages: 1,
      deleteModal: false,
      deleteUid: null,
    }
  },
  computed: {
    fields () {
      return [
        {
          name: 'fromUserBasicInfo.nickName',
          title: '学员',
          width: '15%',
        },
        {
          name: 'comment',
          title: '评论内容',
          width: '50%',
        },
        {
          name: 'toUserBasicInfo.nickName',
          title: '被评论导师',
          width: '15%',
        },
        {
          name: 'createdAt',
          title: '评论时间',
          width: '10%',
        },
        {
          name: '__slot:actions',
          width: '10%',
          dataClass: 'text-left',
        },
      ]
    },
    filteredData () {
      return this.comments
    },
  },
  created () {
    this.listComment()
    console.log(this.$route.query)
  },
  methods: {
    listComment (pageNumber = 1) {
      this.loading = true
      const params = {
        pageSize: this.pageSize,
        pageNumber: pageNumber,
        fromUid: this.fromUid,
        toUid: this.toUid,
        comment: this.content,
      }
      if (this.$route.params.toUid != null) {
        params.toUid = this.$route.params.toUid
      }
      if (this.$route.params.fromUid != null) {
        params.fromUid = this.$route.params.fromUid
      }
      commentApi.listComment(params).then(response => {
        this.comments = response.comments
        this.totalPages = response.pages.totalPage
        this.loading = false
      }).catch(error => alert(error))
    },
    handleStatusChange (status) {
      this.status = status
      this.listComment()
    },
    confirmDelete () {
      if (this.deleteUid === null) return
      commentApi.deleteComment(this.deleteUid).then(response => {
        if (response.success === true) {
          this.listComment()
        }
      }).catch(error => alert(error))
    },
    search: debounce(function (content) {
      this.content = content
      if (this.content === '') { this.content = null }
      this.listComment()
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
<style lang="scss">
.force-wrap td {
  word-break: break-word; /* 文本行的任意字内断开 */
  word-wrap: break-word; /* IE */
  white-space: -moz-pre-wrap; /* Mozilla */
  white-space: -hp-pre-wrap; /* HP printers */
  white-space: -o-pre-wrap; /* Opera 7 */
  white-space: -pre-wrap; /* Opera 4-6 */
  white-space: pre; /* CSS2 */
  white-space: pre-wrap; /* CSS 2.1 */
  white-space: pre-line; /* CSS 3 (and 2.1 as well, actually) */
}
</style>
