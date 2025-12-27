<!-- 姓名：蔡雅琪，学号：25230810505，日期：2025/12/26 -->
<template>
  <div id="app">
    <router-view></router-view>
    <NavBar />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'

export default {
  name: 'App',
  components: {
    NavBar
  }
}
</script>

<style scoped>
/* App组件样式保持为空，样式由各个视图组件管理 */
</style>