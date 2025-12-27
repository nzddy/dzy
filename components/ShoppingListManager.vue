<template>
  <!-- 购物清单组件 -->
  <Transition name="shopping-list">
    <TodoComponents
      v-show="isVisible"
      :isVisible="isVisible"
      :todos="todos"
      :completedCount="completedCount"
      :pendingCount="pendingCount"
      @toggle-visible="$emit('toggle-visible')"
      @add-todo="$emit('add-todo', $event)"
      @remove-todo="$emit('remove-todo', $event)"
      @show-message="$emit('show-message', $event)"
    />
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import TodoComponents from './TodoComponents.vue'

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

const emit = defineEmits(['toggle-visible', 'add-todo', 'remove-todo', 'show-message'])

const completedCount = computed(() => {
  return props.todos.filter(t => t.completed).length
})

const pendingCount = computed(() => {
  return props.todos.filter(t => !t.completed).length
})
</script>

<style scoped>
/* 购物清单过渡动画 */
.shopping-list-enter-active,
.shopping-list-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform, opacity, max-height;
}

.shopping-list-enter-from {
  opacity: 0;
  transform: translateY(-30px) scale(0.9);
  max-height: 0;
  overflow: hidden;
}

.shopping-list-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(0.9);
  max-height: 0;
  overflow: hidden;
}

.shopping-list-enter-to,
.shopping-list-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
  max-height: 600px;
}
</style>