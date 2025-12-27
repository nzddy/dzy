# 好饱零食 - Vue 3 版本

这是一个使用 Vue 3 + Vite 构建的零食购物商城应用，从原生 JavaScript 版本转换而来。

## 功能特性

- 🛍️ 商品展示和分类筛选
- 🛒 购物车管理（添加、删除、修改数量）
- 📱 响应式设计，适配移动端
- 💾 本地存储支持（localStorage）
- ⚡ 限时秒杀倒计时
- 🎯 商品详情展示
- 📋 订单管理

## 技术栈

- Vue 3 (Composition API)
- Vite
- 原生 CSS
- localStorage

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
├── index.html          # HTML 入口文件
├── main.js            # Vue 应用入口
├── App.vue            # 主应用组件
├── styles.css         # 全局样式
├── package.json       # 项目配置
├── vite.config.js     # Vite 配置
└── script.js          # 原生 JS 版本（已转换到 Vue）
```

## 主要组件

### App.vue

主应用组件，包含所有功能：

- **搜索头部**: Logo、搜索框、菜单按钮
- **分类导航**: 商品分类标签切换
- **促销横幅**: 新人专享优惠、限时秒杀
- **商品列表**: 网格布局的商品展示
- **猜你喜欢**: 推荐商品展示
- **购物车**: 底部悬浮购物车和弹窗
- **商品详情**: 商品详细信息弹窗
- **分类侧边栏**: 完整的商品分类菜单

## Vue 3 特性使用

### Composition API

使用 `<script setup>` 语法和 Composition API：

```vue
<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'

// 响应式状态
const cart = ref([])
const currentCategory = ref('all')

// 计算属性
const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

// 生命周期
onMounted(() => {
  loadCartFromStorage()
  renderProducts()
})
</script>
```

### 响应式数据绑定

使用 Vue 的响应式特性替代 DOM 操作：

```vue
<template>
  <div class="cart-count">{{ totalQuantity }}</div>
  <div class="cart-total">¥{{ totalPrice.toFixed(2) }}</div>
</template>
```

### 事件处理

使用 Vue 的事件系统替代原生事件监听：

```vue
<template>
  <button @click="addToCart(product.id)">添加到购物车</button>
  <div @click="toggleCart">购物车信息</div>
</template>
```

## 与原生版本的对比

| 特性 | 原生版本 | Vue 3 版本 |
|------|----------|------------|
| 状态管理 | 全局变量 | 响应式 ref/reactive |
| DOM 操作 | 直接操作 DOM | 虚拟 DOM + 响应式绑定 |
| 事件处理 | addEventListener | @click 指令 |
| 组件化 | 无 | 单文件组件 |
| 数据绑定 | 手动更新 | 自动响应式更新 |
| 计算属性 | 手动计算 | computed 函数 |

## 开发说明

这个版本完整保留了原生版本的所有功能，同时利用了 Vue 3 的特性：

1. **更好的代码组织**: 使用单文件组件，模板、脚本、样式分离
2. **响应式数据**: 自动更新 UI，减少手动 DOM 操作
3. **类型安全**: 更好的开发体验和错误提示
4. **性能优化**: 虚拟 DOM 和高效的更新机制
5. **可维护性**: 清晰的组件结构和数据流

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 开发环境要求

- Node.js 16+
- npm 7+ 或 yarn 1.22+