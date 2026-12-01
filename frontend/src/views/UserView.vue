<template>
    <div class="user-view">
        <!-- tampilan item -->
        <div v-if="currentComponent === 'items'">
        <div class="component-container">
        <ItemList />
        </div>
        </div>

        <!-- Transaction -->
        <div v-if="currentComponent === 'transactions'">
        <div class="component-container">
        <TransactionList />
        </div>
        </div>

        <!-- Riwayat -->
        <div v-if="currentComponent === 'history'">
        <div class="component-container">
        <HistoryList />
        </div>
        </div>
    </div>
</template>

<script>
import ItemList from "@/components/user/history/item/ItemList.vue";
import TransactionList from "@/components/user/history/transaction/TransactionList.vue";
import HistoryList from "@/components/user/history/transaction/HistoryList.vue";

export default {
  name: "UserView",
  components: {
    ItemList,
    TransactionList,
    HistoryList,
  },
  props: {
    currentComponent: {
      type: String,
      required: true,
    },
    isSidebarVisible: {
      type: Boolean,
      required: true,
    },
  },
};
</script>


<style scoped>
.user-view {
  width: 100%;
  padding: 20px;
  margin-top: 60px; 
  margin-left: 240px; 
  min-height: calc(100vh - 60px);
  background-color: #f5f5f5;
}

.component-container {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 20px;
  height: 100%;
}

@media (max-width: 576px) {
  .user-view {
    margin-left: 0; 
    padding: 15px;
  }

  .component-container {
    padding: 15px;
  }
}
</style>