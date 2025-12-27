<template>
  <div>
    <!-- 顶部搜索栏 -->
    <header class="search-header">
      <div class="logo-area">
        <span class="logo-text">🥨 好饱零食</span>
      </div>
      <div class="search-box" @click="openSearch">
        <span class="search-icon">🔍</span>
        <span class="search-placeholder">搜索你想要的零食</span>
      </div>
      <div class="menu-btn" @click="showMenu">
        <span>☰</span>
      </div>
    </header>

    <!-- 主要内容 -->
    <main class="main-content">
      <!-- 顶部导航分类 -->
      <nav class="category-nav">
        <div class="nav-tabs">
          <div 
            v-for="tab in categoryTabs" 
            :key="tab.value"
            class="tab-item" 
            :class="{ active: currentCategory === tab.value }"
            @click="switchCategory(tab.value)"
          >
            {{ tab.label }}
          </div>
        </div>
      </nav>

      <!-- 促销横幅 -->
      <section class="promo-section">
        <div class="promo-banner">
          <div class="banner-left">
            <h3>新人专享</h3>
            <p>首单立减10元</p>
          </div>
          <div class="banner-right">
            <button class="promo-btn">立即领取</button>
          </div>
        </div>
        <div class="flash-sale">
          <div class="sale-header">
            <span class="sale-icon">⚡</span>
            <span class="sale-title">限时秒杀</span>
            <span class="countdown">{{ countdown }}</span>
            <span class="more-arrow">更多 ></span>
          </div>
        </div>
      </section>

      <!-- 商品展示区 -->
      <section class="products-section">
        <div class="section-header">
          <h2 class="section-title">为你推荐</h2>
        </div>
        <div class="products-grid">
          <div 
            v-for="product in displayedProducts" 
            :key="product.id"
            class="product-card" 
            @click="showProductDetail(product)"
          >
            <div class="product-image">
              {{ product.emoji }}
              <div 
                v-if="product.originalPrice && product.originalPrice > product.price" 
                class="discount-badge"
              >
                ¥{{ (product.originalPrice - product.price).toFixed(0) }}元
              </div>
            </div>
            <div class="product-info">
              <div class="product-name">{{ product.name }}</div>
              <div class="product-spec">{{ product.spec }}</div>
              <div class="product-price">
                <div>
                  <span class="current-price">¥{{ product.price.toFixed(2) }}</span>
                  <span 
                    v-if="product.originalPrice && product.originalPrice > product.price" 
                    class="original-price"
                  >
                    ¥{{ product.originalPrice.toFixed(2) }}
                  </span>
                </div>
                <button 
                  class="add-to-cart" 
                  @click.stop="addToCart(product.id)"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="load-more" @click="loadMoreProducts" v-if="hasMoreProducts">
          <span>加载更多商品 ↓</span>
        </div>
        <div class="load-more" v-else>
          <span>没有更多商品了</span>
        </div>
      </section>

      <!-- 猜你喜欢 -->
      <section class="guess-like-section">
        <div class="section-header">
          <h2 class="section-title">猜你喜欢</h2>
        </div>
        <div class="like-products">
          <div 
            v-for="product in likeProducts" 
            :key="product.id"
            class="product-card" 
            @click="showProductDetail(product)"
          >
            <div class="product-image">
              {{ product.emoji }}
            </div>
            <div class="product-info">
              <div class="product-name">{{ product.name }}</div>
              <div class="product-spec">{{ product.spec }}</div>
              <div class="product-price">
                <div>
                  <span class="current-price">¥{{ product.price.toFixed(2) }}</span>
                </div>
                <button 
                  class="add-to-cart" 
                  @click.stop="addToCart(product.id)"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 底部购物车悬浮栏 -->
    <div class="bottom-cart-bar">
      <div class="cart-info" @click="$router.push('/cart')">
        <div class="cart-icon-wrapper">
          <span class="cart-icon">🛒</span>
          <span v-if="totalQuantity > 0" class="cart-count">{{ totalQuantity }}</span>
        </div>
        <div class="cart-details">
          <div class="cart-total">¥{{ totalPrice.toFixed(2) }}</div>
          <div class="delivery-info">满35元免配送费</div>
        </div>
      </div>
      <div class="cart-actions">
        <button 
          class="todo-toggle-btn" 
          :class="{ active: isVisible }"
          @click="toggleShoppingList"
        >
          <span class="todo-btn-icon">{{ isVisible ? '📝' : '📋' }}</span>
          <span>{{ isVisible ? '隐藏清单' : '购物清单' }}</span>
        </button>
        <button 
          class="checkout-btn" 
          @click="$router.push('/cart')" 
          :disabled="cart.length === 0"
        >
          去结算
        </button>
      </div>
    </div>

    <!-- 购物清单组件 -->
    <ShoppingListManager
      :isVisible="isVisible"
      :todos="todos"
      @toggle-visible="toggleShoppingList"
      @add-todo="handleAddTodo"
      @remove-todo="handleRemoveTodo"
      @show-message="handleShowMessage"
    />

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ShoppingListManager from '../components/ShoppingListManager.vue'

const products = [
  { id: 1, name: "乐事原味薯片", category: "chips", price: 6.5, originalPrice: 8.5, emoji: "🥔", spec: "104g", description: "香脆可口的乐事经典薯片，精选土豆原料，口感酥脆。" },
  { id: 2, name: "可口可乐", category: "drinks", price: 3.5, emoji: "🥤", spec: "500ml", description: "世界知名碳酸饮料，冰爽解渴，搭配零食更佳。" },
  { id: 3, name: "德芙丝滑牛奶巧克力", category: "candy", price: 12.8, originalPrice: 15.8, emoji: "🍫", spec: "43g", description: "丝滑香浓的德芙巧克力，每一口都是幸福的味道。" },
  { id: 4, name: "旺旺雪饼", category: "biscuits", price: 8.9, emoji: "🍘", spec: "200g", description: "台湾经典零食，酥脆香甜，老少皆宜。" },
  { id: 5, name: "奥利奥原味饼干", category: "biscuits", price: 15.8, originalPrice: 18.8, emoji: "🍪", spec: "106g", description: "扭一扭，舔一舔，泡一泡！经典夹心饼干。" },
  { id: 6, name: "百事可乐", category: "drinks", price: 3.5, emoji: "🥤", spec: "500ml", description: "美式经典碳酸饮料，畅饮无极限。" },
  { id: 7, name: "士力架花生夹心巧克力", category: "candy", price: 5.5, emoji: "🍫", spec: "51g", description: "横扫饥饿，补充能量，运动后的最佳选择。" },
  { id: 8, name: "品客原味薯片", category: "chips", price: 11.8, originalPrice: 14.8, emoji: "🥔", spec: "165g", description: "美国进口薯片，罐装保鲜，口感独特。" },
  { id: 9, name: "农夫山泉天然水", category: "drinks", price: 2.0, emoji: "💧", spec: "550ml", description: "大自然的搬运工，纯净天然饮用水。" },
  { id: 10, name: "MM花生牛奶巧克力豆", category: "candy", price: 8.8, emoji: "🌈", spec: "100g", description: "只溶在口，不溶在手，多彩巧克力豆。" },
  { id: 11, name: "洽洽五香瓜子", category: "nuts", price: 9.9, emoji: "🌻", spec: "280g", description: "五香瓜子，休闲时光的好伴侣。" },
  { id: 12, name: "三只松鼠每日坚果", category: "nuts", price: 25.8, originalPrice: 35.8, emoji: "🥜", spec: "25g×7袋", description: "精选优质坚果，营养丰富，口感香脆。" },
  { id: 13, name: "乐事黄瓜味薯片", category: "chips", price: 6.5, emoji: "🥒", spec: "104g", description: "清新黄瓜味，爽脆不腻。" },
  { id: 14, name: "雪碧柠檬味汽水", category: "drinks", price: 3.5, emoji: "🍋", spec: "500ml", description: "柠檬味汽水，清爽解渴。" },
  { id: 15, name: "费列罗榛果威化巧克力", category: "candy", price: 35.8, originalPrice: 45.8, emoji: "🎁", spec: "200g", description: "意大利进口榛果威化巧克力，送礼首选。" },
  { id: 16, name: "好丽友派", category: "biscuits", price: 12.5, emoji: "🍰", spec: "216g", description: "韩国经典蛋糕派，松软香甜。" },
  { id: 17, name: "盼盼小面包", category: "biscuits", price: 5.8, emoji: "🍞", spec: "400g", description: "松软香甜小面包，早餐好选择。" },
  { id: 18, name: "百草味夏威夷果", category: "nuts", price: 28.8, emoji: "🌰", spec: "200g", description: "进口夏威夷果，奶香浓郁。" }
]

const cart = ref([])
const currentCategory = ref('all')
const displayedProducts = ref([])
const detailQuantity = ref(1)
const countdown = ref('02:15:30')
const isVisible = ref(false)
const todos = ref([
  { id: 1, text: '乐事原味薯片', completed: false, time: '14:30' },
  { id: 2, text: '可口可乐', completed: true, time: '14:25' },
  { id: 3, text: '德芙巧克力', completed: false, time: '14:20' }
])

const categoryTabs = [
  { label: '推荐', value: 'all' },
  { label: '薯片', value: 'chips' },
  { label: '糖果', value: 'candy' },
  { label: '饮料', value: 'drinks' },
  { label: '坚果', value: 'nuts' }
]

const totalQuantity = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const filteredProducts = computed(() => {
  if (currentCategory.value === 'all') {
    return [...products].sort(() => Math.random() - 0.5)
  }
  return products.filter(product => product.category === currentCategory.value)
})

const hasMoreProducts = computed(() => {
  return displayedProducts.value.length < filteredProducts.value.length
})

const likeProducts = computed(() => {
  return [...products].sort(() => Math.random() - 0.5).slice(0, 4)
})

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem('snackCart')
  if (savedCart) {
    cart.value = JSON.parse(savedCart)
  }
}

const saveCartToStorage = () => {
  localStorage.setItem('snackCart', JSON.stringify(cart.value))
}

const renderProducts = () => {
  displayedProducts.value = filteredProducts.value.slice(0, 6)
}

const switchCategory = (category) => {
  currentCategory.value = category
  renderProducts()
}

const loadMoreProducts = () => {
  const currentLength = displayedProducts.value.length
  const moreProducts = filteredProducts.value.slice(currentLength, currentLength + 4)
  displayedProducts.value.push(...moreProducts)
}

const addToCart = (productId) => {
  const product = products.find(p => p.id === productId)
  if (!product) return

  const existingItem = cart.value.find(item => item.id === productId)
  
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.value.push({
      ...product,
      quantity: 1
    })
  }
  
  saveCartToStorage()
  handleShowMessage(`已添加 ${product.name} 到购物车`, 'success')
}

const showProductDetail = (product) => {
  const detail = `
商品名称：${product.name}
商品规格：${product.spec}
商品价格：¥${product.price.toFixed(2)}
${product.originalPrice && product.originalPrice > product.price ? `原价：¥${product.originalPrice.toFixed(2)}（立省¥${(product.originalPrice - product.price).toFixed(2)}）` : ''}
商品描述：${product.description}
  `.trim()
  
  handleShowMessage(detail, 'info')
}

const openSearch = () => {
  handleShowMessage('搜索功能开发中...', 'info')
}

const showMenu = () => {
  handleShowMessage('菜单功能开发中...', 'info')
}

const toggleShoppingList = () => {
  isVisible.value = !isVisible.value
}

// 加载购物清单数据
const loadTodosFromStorage = () => {
  const savedTodos = localStorage.getItem('snackTodos')
  if (savedTodos) {
    try {
      todos.value = JSON.parse(savedTodos)
    } catch (error) {
      console.error('加载购物清单数据失败:', error)
    }
  }
}

// 保存购物清单数据
const saveTodosToStorage = () => {
  localStorage.setItem('snackTodos', JSON.stringify(todos.value))
}

const handleAddTodo = (todo) => {
  todos.value.push(todo)
  saveTodosToStorage()
}

const handleRemoveTodo = (index) => {
  const removedTodo = todos.value[index]
  todos.value.splice(index, 1)
  saveTodosToStorage()
  
  // 显示删除确认消息
  handleShowMessage(`已删除: ${removedTodo.text}`, 'info')
}

const handleShowMessage = (message, type = 'info') => {
  // 创建更好的消息提示系统
  const messageElement = document.createElement('div')
  messageElement.className = `toast-message toast-${type}`
  messageElement.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
    <span class="toast-text">${message}</span>
  `
  
  // 添加样式
  messageElement.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  `
  
  document.body.appendChild(messageElement)
  
  setTimeout(() => {
    if (messageElement.parentNode) {
      messageElement.parentNode.removeChild(messageElement)
    }
  }, 3000)
}

let countdownTimer
const startCountdown = () => {
  countdownTimer = setInterval(() => {
    const times = countdown.value.split(':')
    let hours = parseInt(times[0])
    let minutes = parseInt(times[1])
    let seconds = parseInt(times[2])
    
    seconds--
    if (seconds < 0) {
      seconds = 59
      minutes--
      if (minutes < 0) {
        minutes = 59
        hours--
        if (hours < 0) {
          hours = 2
        }
      }
    }
    
    countdown.value = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }, 1000)
}

onMounted(() => {
  loadCartFromStorage()
  loadTodosFromStorage()
  renderProducts()
  startCountdown()
  
  // 添加全局样式
  const style = document.createElement('style')
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; transform: translateX(100%); }
    }
  `
  document.head.appendChild(style)
})

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

<style scoped>
.search-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: linear-gradient(135deg, #ff6b35 0%, #f77737 100%);
  padding: 12px 16px;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-area {
  display: flex;
  align-items: center;
}

.logo-text {
  color: white;
  font-size: 16px;
  font-weight: 600;
}

.search-box {
  flex: 1;
  background: rgba(255,255,255,0.9);
  border-radius: 20px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #999;
  font-size: 14px;
  cursor: pointer;
}

.search-icon {
  font-size: 16px;
}

.menu-btn {
  color: white;
  font-size: 20px;
  background: rgba(255,255,255,0.2);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  cursor: pointer;
}

.main-content {
  margin-top: 60px;
  margin-bottom: 80px;
  background: #f5f5f5;
  min-height: 100vh;
}

.category-nav {
  background: white;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 60px;
  z-index: 100;
}

.nav-tabs {
  display: flex;
  overflow-x: auto;
  padding: 0 16px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.nav-tabs::-webkit-scrollbar {
  display: none;
}

.tab-item {
  flex: 1;
  padding: 16px 12px;
  font-size: 14px;
  color: #666;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
  text-align: center;
}

.tab-item.active {
  color: #ff6b35;
  border-bottom-color: #ff6b35;
}

.promo-section {
  margin: 12px 16px;
}

.promo-banner {
  background: linear-gradient(135deg, #ff6b35 0%, #f77737 100%);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  box-shadow: 0 4px 12px rgba(255,107,53,0.2);
}

.banner-left h3 {
  color: white;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
}

.banner-left p {
  color: rgba(255,255,255,0.8);
  font-size: 14px;
}

.promo-btn {
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all 0.3s;
}

.promo-btn:hover {
  background: rgba(255,255,255,0.3);
}

.flash-sale {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.sale-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sale-icon {
  font-size: 20px;
}

.sale-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  flex: 1;
}

.countdown {
  background: #ff6b35;
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
}

.more-arrow {
  color: #999;
  font-size: 14px;
}

.products-section, .guess-like-section {
  background: white;
  margin: 12px 16px;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.section-header {
  margin-bottom: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.products-grid, .like-products {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #f0f0f0;
  transition: all 0.3s;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.product-image {
  width: 100%;
  height: 120px;
  background: #fff8f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  position: relative;
}

.discount-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #ff4757;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
}

.product-info {
  padding: 12px;
}

.product-name {
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
  line-height: 1.4;
  font-weight: 500;
}

.product-spec {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.product-price {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.current-price {
  color: #ff6b35;
  font-size: 16px;
  font-weight: 600;
}

.original-price {
  color: #999;
  font-size: 12px;
  text-decoration: line-through;
  margin-left: 4px;
}

.add-to-cart {
  background: #ff6b35;
  color: white;
  border: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.add-to-cart:hover {
  background: #f77737;
  transform: scale(1.1);
}

.load-more {
  text-align: center;
  padding: 20px;
  color: #999;
  font-size: 14px;
  cursor: pointer;
}

.load-more:hover {
  color: #ff6b35;
}

.bottom-cart-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 -2px 12px rgba(0,0,0,0.1);
  z-index: 1000;
  min-height: 70px;
  gap: 16px;
}

.cart-info {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex: 1;
}

.cart-icon-wrapper {
  position: relative;
  width: 40px;
  height: 40px;
  background: #ff6b35;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-icon {
  color: white;
  font-size: 20px;
}

.cart-count {
  position: absolute;
  top: -4px;
  right: -4px;
  background: #ff4757;
  color: white;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
}

.cart-details {
  flex: 1;
}

.cart-total {
  font-size: 18px;
  font-weight: 600;
  color: #ff6b35;
}

.delivery-info {
  font-size: 12px;
  color: #999;
}

.cart-actions {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;
  z-index: 1001;
  position: relative;
  min-width: 200px;
  justify-content: flex-end;
}

.todo-toggle-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  color: #333;
  border: 2px solid #ff6b35;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  flex-shrink: 0;
  position: relative;
  z-index: 1002;
  min-width: 100px;
  justify-content: center;
  transform-origin: center;
}

.todo-toggle-btn:hover {
  background: #ff6b35;
  color: white;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 20px rgba(255,107,53,0.4);
}

.todo-toggle-btn:active {
  transform: translateY(0) scale(0.95);
  transition: all 0.1s ease;
}

/* 按钮激活状态 - 当购物清单显示时 */
.todo-toggle-btn.active {
  background: #ff6b35;
  color: white;
  box-shadow: 0 0 0 4px rgba(255,107,53,0.2);
}

.todo-btn-icon {
  font-size: 16px;
}

.checkout-btn {
  background: #ff6b35;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.checkout-btn:hover {
  background: #f77737;
}

.checkout-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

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
