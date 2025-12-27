<!-- 姓名：蔡雅琪，学号：25230810505，日期：2025/12/26 -->
<template>
  <nav class="navbar">
    <router-link to="/products" class="nav-item" :class="{ active: route.path === '/products' }">
      <span class="nav-icon">🛍️</span>
      <span class="nav-text">商品</span>
    </router-link>
    <div class="nav-item" :class="{ active: isMenuOpen }" @click="toggleMenu">
      <span class="nav-icon">📝</span>
      <span class="nav-text">待办</span>
      <span v-if="todoCount > 0" class="nav-badge">{{ todoCount }}</span>
    </div>
    <router-link to="/cart" class="nav-item" :class="{ active: route.path === '/cart' }">
      <span class="nav-icon">🛒</span>
      <span class="nav-text">购物车</span>
      <span v-if="cartCount > 0" class="nav-badge">{{ cartCount }}</span>
    </router-link>
  </nav>

  <!-- 待办事项弹出层 -->
  <div v-show="isMenuOpen" class="menu-overlay" @click="closeMenu">
    <div class="todo-popup" @click.stop>
      <div class="popup-header">
        <h3>📝 我的待办</h3>
        <button class="close-btn" @click="closeMenu">✕</button>
      </div>
      
      <div class="popup-content">
        <!-- 添加待办事项 -->
        <div class="add-todo">
          <input 
            v-model="newTodo" 
            @keyup.enter="addTodo"
            placeholder="添加待办事项..."
            class="todo-input"
          >
          <button @click="addTodo" class="add-btn">➕</button>
        </div>
        
        <!-- 待办事项列表 -->
        <div class="todo-list">
          <div 
            v-for="(todo, index) in todos" 
            :key="todo.id"
            class="todo-item"
            :class="{ completed: todo.completed }"
          >
            <input 
              type="checkbox" 
              v-model="todo.completed"
              @change="updateTodo"
              class="todo-checkbox"
            >
            <span class="todo-text">{{ todo.text }}</span>
            <span class="todo-time">{{ todo.time }}</span>
            <button @click="removeTodo(index)" class="delete-btn">🗑️</button>
          </div>
        </div>
        
        <!-- 统计信息 -->
        <div class="todo-stats">
          <span>总计: {{ todos.length }} 项</span>
          <span>已完成: {{ completedCount }} 项</span>
          <span>待完成: {{ pendingCount }} 项</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const cart = ref([])
const isMenuOpen = ref(false)
const newTodo = ref('')
const todos = ref([])

const cartCount = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const todoCount = computed(() => {
  return todos.value.filter(t => !t.completed).length
})

const completedCount = computed(() => {
  return todos.value.filter(t => t.completed).length
})

const pendingCount = computed(() => {
  return todos.value.filter(t => !t.completed).length
})

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem('snackCart')
  if (savedCart) {
    cart.value = JSON.parse(savedCart)
  }
}

const loadTodosFromStorage = () => {
  const savedTodos = localStorage.getItem('navBarTodos')
  if (savedTodos) {
    todos.value = JSON.parse(savedTodos)
  } else {
    // 初始待办事项
    todos.value = [
      { id: 1, text: '检查购物清单', completed: false, time: '14:30' },
      { id: 2, text: '购买零食', completed: true, time: '14:25' },
      { id: 3, text: '评价商品', completed: false, time: '14:20' }
    ]
  }
}

const saveTodosToStorage = () => {
  localStorage.setItem('navBarTodos', JSON.stringify(todos.value))
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const addTodo = () => {
  const text = newTodo.value.trim()
  if (!text) {
    return
  }
  
  const now = new Date()
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
  
  todos.value.unshift({
    id: Date.now(),
    text: text,
    completed: false,
    time: timeStr
  })
  
  newTodo.value = ''
  saveTodosToStorage()
}

const updateTodo = () => {
  saveTodosToStorage()
}

const removeTodo = (index) => {
  todos.value.splice(index, 1)
  saveTodosToStorage()
}

// 监听 todos 变化并保存
watch(todos, saveTodosToStorage, { deep: true })

onMounted(() => {
  loadCartFromStorage()
  loadTodosFromStorage()
})
</script>

<style scoped>
.navbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  display: flex;
  justify-content: space-around;
  padding: 8px 0;
  box-shadow: 0 -2px 12px rgba(0,0,0,0.1);
  z-index: 1000;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #999;
  padding: 8px 24px;
  border-radius: 8px;
  transition: all 0.3s;
  position: relative;
}

.nav-item.active {
  color: #ff6b35;
  background: rgba(255, 107, 53, 0.1);
}

.nav-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.nav-text {
  font-size: 12px;
  font-weight: 500;
}

.nav-badge {
  position: absolute;
  top: 4px;
  right: 8px;
  background: #ff4757;
  color: white;
  font-size: 10px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  font-weight: 600;
}

/* 待办事项弹出层样式 */
.menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.todo-popup {
  background: white;
  border-radius: 12px;
  width: 320px;
  max-width: 90vw;
  max-height: 70vh;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  color: white;
  border-radius: 12px 12px 0 0;
}

.popup-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.popup-content {
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.add-todo {
  display: flex;
  margin-bottom: 16px;
  gap: 8px;
}

.todo-input {
  flex: 1;
  padding: 10px 12px;
  border: 2px solid #f0f0f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.todo-input:focus {
  border-color: #ff6b35;
}

.add-btn {
  background: #ff6b35;
  border: none;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.3s;
}

.add-btn:hover {
  background: #ff5722;
  transform: scale(1.1);
}

.todo-list {
  margin-bottom: 16px;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 8px;
  transition: all 0.3s;
}

.todo-item:hover {
  background: #e9ecef;
  transform: translateX(2px);
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #666;
}

.todo-checkbox {
  width: 18px;
  height: 18px;
  margin-right: 12px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.todo-time {
  font-size: 12px;
  color: #666;
  margin-right: 8px;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  opacity: 0.6;
  transition: all 0.3s;
  padding: 4px;
}

.delete-btn:hover {
  opacity: 1;
  transform: scale(1.2);
}

.todo-stats {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  font-size: 12px;
  color: #666;
}

/* 滚动条样式 */
.popup-content::-webkit-scrollbar {
  width: 4px;
}

.popup-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.popup-content::-webkit-scrollbar-thumb {
  background: #ddd;
  border-radius: 2px;
}

.popup-content::-webkit-scrollbar-thumb:hover {
  background: #ccc;
}
</style>
