<template>
  <div class="cart-view">
    <!-- 顶部导航栏 -->
    <header class="cart-header">
      <button class="back-btn" @click="router.push('/')">←</button>
      <h1 class="page-title">购物车</h1>
      <div class="header-spacer"></div>
    </header>

    <!-- 购物车内容 -->
    <main class="cart-content">
      <div v-if="cart.length === 0" class="empty-cart">
        <div class="empty-icon">🛒</div>
        <div class="empty-text">购物车是空的</div>
        <button class="go-shopping" @click="router.push('/')">去购物</button>
      </div>
      
      <div v-else>
        <!-- 购物车列表 -->
        <div class="cart-items-list">
          <div 
            v-for="item in cart" 
            :key="item.id"
            class="cart-item"
          >
            <div class="cart-item-image">{{ item.emoji }}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">{{ item.name }}</div>
              <div class="cart-item-spec">{{ item.spec }}</div>
              <div class="cart-item-price">¥{{ item.price.toFixed(2) }}</div>
              <div class="cart-item-quantity">
                <button class="quantity-btn" @click="updateCartQuantity(item.id, -1)">-</button>
                <span class="quantity-value">{{ item.quantity }}</span>
                <button class="quantity-btn" @click="updateCartQuantity(item.id, 1)">+</button>
              </div>
              <button class="remove-btn" @click="removeCartItem(item.id)">删除</button>
            </div>
          </div>
        </div>

        <!-- 结算按钮区域 -->
        <div class="checkout-section">
          <div class="checkout-summary">
            <div class="summary-item">
              <span>商品金额：</span>
              <span>¥{{ totalPrice.toFixed(2) }}</span>
            </div>
            <div class="summary-item">
              <span>配送费：</span>
              <span>{{ totalPrice >= 35 ? '免费' : '¥5.00' }}</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-total">
              <span>实付金额：</span>
              <span>¥{{ (totalPrice + (totalPrice >= 35 ? 0 : 5)).toFixed(2) }}</span>
            </div>
          </div>
          <button 
            class="checkout-btn" 
            @click="checkout"
            :disabled="cart.length === 0"
            :class="{ 'disabled': cart.length === 0 }"
          >
            {{ cart.length === 0 ? '购物车为空' : '去结算' }}
          </button>
        </div>

        <!-- 清空购物车按钮 -->
        <div class="clear-cart-section">
          <button class="clear-cart-btn" @click="clearCart">清空购物车</button>
        </div>
      </div>
    </main>

    <!-- 订单历史按钮 -->
    <div v-if="orders.length > 0" class="order-history-section">
      <div class="section-header">
        <h3 class="section-title">订单历史</h3>
        <span class="order-count">{{ orders.length }}个订单</span>
      </div>
      <div class="order-list">
        <div 
          v-for="order in orders.slice(0, 3)" 
          :key="order.id"
          class="order-item"
        >
          <div class="order-header">
            <span class="order-id">订单号：{{ order.id }}</span>
            <span class="order-status" :class="order.status">{{ order.status }}</span>
          </div>
          <div class="order-details">
            <span class="order-date">{{ order.date }}</span>
            <span class="order-total">¥{{ order.total.toFixed(2) }}</span>
          </div>
        </div>
      </div>
      <div v-if="orders.length > 3" class="view-all-orders">
        <span>查看更多订单</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const cart = ref([])
const orders = ref([])

const totalQuantity = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem('snackCart')
  if (savedCart) {
    cart.value = JSON.parse(savedCart)
  }
}

const loadOrdersFromStorage = () => {
  const savedOrders = localStorage.getItem('snackOrders')
  if (savedOrders) {
    orders.value = JSON.parse(savedOrders)
  }
}

const saveCartToStorage = () => {
  localStorage.setItem('snackCart', JSON.stringify(cart.value))
}

const saveOrdersToStorage = () => {
  localStorage.setItem('snackOrders', JSON.stringify(orders.value))
}

const updateCartQuantity = (productId, change) => {
  const item = cart.value.find(item => item.id === productId)
  if (!item) return
  
  item.quantity += change
  
  if (item.quantity <= 0) {
    cart.value = cart.value.filter(item => item.id !== productId)
  }
  
  saveCartToStorage()
}

const removeCartItem = (productId) => {
  if (confirm('确定要删除这个商品吗？')) {
    cart.value = cart.value.filter(item => item.id !== productId)
    saveCartToStorage()
  }
}

const clearCart = () => {
  if (cart.value.length === 0) return
  
  if (confirm('确定要清空购物车吗？')) {
    cart.value = []
    saveCartToStorage()
    alert('购物车已清空')
  }
}

const checkout = () => {
  if (cart.value.length === 0) {
    handleShowMessage('购物车是空的', 'info')
    return
  }
  
  // 简单结算逻辑
  const deliveryFee = totalPrice.value >= 35 ? 0 : 5
  const finalTotal = totalPrice.value + deliveryFee
  
  const confirmMessage = `订单金额：¥${totalPrice.value.toFixed(2)}
配送费：${deliveryFee === 0 ? '免费' : `¥${deliveryFee.toFixed(2)}`}
实付金额：¥${finalTotal.toFixed(2)}`
  
  if (confirm(confirmMessage + '\n\n确认结算？')) {
    // 创建简单订单
    const order = {
      id: Date.now(),
      date: new Date().toLocaleString('zh-CN'),
      items: [...cart.value],
      total: finalTotal,
      status: '待发货'
    }
    
    // 保存订单
    orders.value.unshift(order)
    saveOrdersToStorage()
    
    // 清空购物车
    cart.value = []
    saveCartToStorage()
    
    handleShowMessage(`结算成功！订单号：${order.id}`, 'success')
    
    // 延迟跳转回首页
    setTimeout(() => {
      router.push('/')
    }, 1500)
  }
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

onMounted(() => {
  loadCartFromStorage()
  loadOrdersFromStorage()
  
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
</script>

<style scoped>
.cart-view {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 20px;
}

.cart-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  z-index: 1000;
}

.back-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #333;
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.back-btn:hover {
  background: #f0f0f0;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  flex: 1;
  text-align: center;
}

.header-spacer {
  width: 32px;
}

.cart-content {
  margin-top: 60px;
  padding: 16px;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 80px;
  margin-bottom: 20px;
}

.empty-text {
  font-size: 16px;
  color: #999;
  margin-bottom: 24px;
}

.go-shopping {
  background: #ff6b35;
  color: white;
  border: none;
  padding: 12px 32px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.go-shopping:hover {
  background: #f77737;
}

.cart-items-list {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.cart-item {
  display: flex;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item-image {
  width: 80px;
  height: 80px;
  background: #fff8f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  margin-right: 12px;
  flex-shrink: 0;
}

.cart-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cart-item-name {
  font-size: 15px;
  color: #333;
  font-weight: 500;
  line-height: 1.4;
}

.cart-item-spec {
  font-size: 12px;
  color: #999;
}

.cart-item-price {
  font-size: 18px;
  color: #ff6b35;
  font-weight: 600;
}

.cart-item-quantity {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8f8f8;
  width: fit-content;
  padding: 4px 12px;
  border-radius: 20px;
}

.quantity-btn {
  width: 24px;
  height: 24px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.3s;
}

.quantity-btn:hover {
  background: #ff6b35;
  color: white;
  border-color: #ff6b35;
}

.quantity-value {
  font-size: 14px;
  min-width: 20px;
  text-align: center;
  font-weight: 600;
}

.remove-btn {
  background: none;
  border: none;
  color: #ff4757;
  font-size: 12px;
  cursor: pointer;
  align-self: flex-start;
  padding: 4px 0;
  width: fit-content;
}

.remove-btn:hover {
  text-decoration: underline;
}

.clear-cart-section {
  margin-top: 16px;
  text-align: center;
}

.clear-cart-btn {
  background: white;
  border: 1px solid #ff4757;
  color: #ff4757;
  padding: 10px 24px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.clear-cart-btn:hover {
  background: #ff4757;
  color: white;
}

/* 结算区域样式 */
.checkout-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-top: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.checkout-summary {
  margin-bottom: 20px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 14px;
  color: #666;
}

.summary-divider {
  height: 1px;
  background: #f0f0f0;
  margin: 12px 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  color: #ff6b35;
}

.checkout-btn {
  width: 100%;
  background: #ff6b35;
  color: white;
  border: none;
  padding: 16px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.checkout-btn:hover {
  background: #f77737;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
}

.checkout-btn.disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.checkout-btn.disabled:hover {
  background: #ccc;
  transform: none;
  box-shadow: none;
}
</style>
