<!-- 姓名：蔡雅琪，学号：25230810505，日期：2025/12/26 -->
<template>
  <div class="todo-container">
    <div 
      class="todo-header"
      @mousedown="startDrag"
      @touchstart="startDrag"
    >
      <h3>📝 购物清单</h3>
      <button class="toggle-btn" @click="toggleVisible">
        {{ isVisible ? '🔽 收起' : '🔀 展开' }}
      </button>
    </div>
    
    <div v-show="isVisible" class="todo-content">
      <!-- 添加待办事项 -->
      <div class="add-todo">
        <input 
          v-model="newTodo" 
          @keyup.enter="addTodo"
          placeholder="添加购物清单项..."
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
  @change="() => updateTodo(index)"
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
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  todos: {
    type: Array,
    default: () => []
  }
})

const completedCount = computed(() => {
  return props.todos.filter(todo => todo.completed).length
})

const pendingCount = computed(() => {
  return props.todos.filter(todo => !todo.completed).length
})

const emit = defineEmits(['toggle-visible', 'add-todo', 'remove-todo', 'show-message'])

const newTodo = ref('')
const isDragging = ref(false)
const dragStartX = ref(0)
const dragStartY = ref(0)
const elementStartX = ref(0)
const elementStartY = ref(0)

const toggleVisible = () => {
  emit('toggle-visible')
}

const addTodo = () => {
  const text = newTodo.value.trim()
  if (!text) {
    emit('show-message', '请输入待办事项内容', 'error')
    return
  }
  
  const now = new Date()
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
  
  emit('add-todo', {
    id: Date.now(),
    text: text,
    completed: false,
    time: timeStr
  })
  
  newTodo.value = ''
  emit('show-message', '清单项添加成功！', 'success')
}

const updateTodo = (index) => {
  // 添加轻微动画效果
  const checkbox = event.target
  if (checkbox) {
    checkbox.parentElement.style.transform = 'scale(1.05)'
    setTimeout(() => {
      checkbox.parentElement.style.transform = 'scale(1)'
    }, 200)
  }
  
  const todo = props.todos[index]
  const status = todo.completed ? '已完成' : '待完成'
  emit('show-message', `"${todo.text}" 标记为${status}`, 'info')
}

const removeTodo = (index) => {
  const todoText = props.todos[index].text
  emit('remove-todo', index)
  emit('show-message', `已删除: ${todoText}`, 'info')
}

const updatePosition = (x, y) => {
  const container = document.querySelector('.todo-container')
  if (!container) return
  
  const rect = container.getBoundingClientRect()
  
  // 限制在视窗范围内
  const maxX = window.innerWidth - rect.width
  const maxY = window.innerHeight - rect.height
  
  const finalX = Math.max(0, Math.min(x, maxX))
  const finalY = Math.max(0, Math.min(y, maxY))
  
  container.style.left = `${finalX}px`
  container.style.top = `${finalY}px`
  container.style.right = 'auto'
}

const handleDrag = (e) => {
  if (!isDragging.value) return
  
  let clientX, clientY
  if (e.type === 'mousemove') {
    clientX = e.clientX
    clientY = e.clientY
  } else if (e.type === 'touchmove') {
    const touch = e.touches[0]
    clientX = touch.clientX
    clientY = touch.clientY
  }
  
  const deltaX = clientX - dragStartX.value
  const deltaY = clientY - dragStartY.value
  
  const newX = elementStartX.value + deltaX
  const newY = elementStartY.value + deltaY
  
  updatePosition(newX, newY)
}

const endDrag = () => {
  if (isDragging.value) {
    isDragging.value = false
    const container = document.querySelector('.todo-container')
    if (container) {
      container.classList.remove('dragging')
    }
  }
}

const startDrag = (e) => {
  isDragging.value = true
  
  if (e.type === 'mousedown') {
    dragStartX.value = e.clientX
    dragStartY.value = e.clientY
  } else if (e.type === 'touchstart') {
    const touch = e.touches[0]
    dragStartX.value = touch.clientX
    dragStartY.value = touch.clientY
  }
  
  const container = document.querySelector('.todo-container')
  if (!container) return
  
  const rect = container.getBoundingClientRect()
  elementStartX.value = rect.left
  elementStartY.value = rect.top
  
  container.classList.add('dragging')
  e.preventDefault()
}

onMounted(() => {
  // 添加全局事件监听器
  document.addEventListener('mousemove', handleDrag)
  document.addEventListener('mouseup', endDrag)
  document.addEventListener('touchmove', handleDrag, { passive: false })
  document.addEventListener('touchend', endDrag)
})

onUnmounted(() => {
  // 清理事件监听器
  document.removeEventListener('mousemove', handleDrag)
  document.removeEventListener('mouseup', endDrag)
  document.removeEventListener('touchmove', handleDrag)
  document.removeEventListener('touchend', endDrag)
})
</script>

<style scoped>
.todo-container {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  z-index: 999;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  cursor: move;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.todo-container:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.todo-container.dragging {
  opacity: 0.9;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  z-index: 1000;
}

.todo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  color: white;
  border-radius: 12px 12px 0 0;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}

.todo-header:active {
  cursor: grabbing;
}

.todo-header::before {
  content: '⋮⋮';
  position: absolute;
  left: 8px;
  font-size: 12px;
  opacity: 0.6;
}

.todo-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.toggle-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.3s ease;
}

.toggle-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.todo-content {
  padding: 16px;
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
  transition: border-color 0.3s ease;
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
  transition: all 0.3s ease;
}

.add-btn:hover {
  background: #ff5722;
  transform: scale(1.1);
}

.todo-list {
  max-height: 240px;
  overflow-y: auto;
  margin-bottom: 16px;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 8px;
  transition: all 0.3s ease;
  position: relative;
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
  transition: all 0.3s ease;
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
.todo-list::-webkit-scrollbar {
  width: 4px;
}

.todo-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.todo-list::-webkit-scrollbar-thumb {
  background: #ddd;
  border-radius: 2px;
}

.todo-list::-webkit-scrollbar-thumb:hover {
  background: #ccc;
}

/* 动画效果 */
.todo-item {
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .todo-container {
    position: absolute;
    top: 80px;
    right: 10px;
    width: 280px;
    max-width: 90vw;
  }
  
  .todo-content {
    max-height: 180px;
  }
  
  .todo-header h3 {
    font-size: 14px;
  }
  
  .todo-input {
    font-size: 14px;
  }
  
  .todo-stats {
    font-size: 11px;
  }
  
  /* 移动设备上也支持拖拽 */
  .todo-header {
    cursor: grab;
  }
  
  .todo-header:active {
    cursor: grabbing;
  }
}
</style>