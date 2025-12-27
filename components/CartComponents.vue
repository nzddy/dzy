<template>
  <div>
    <!-- 底部购物车悬浮栏 -->
    <div class="bottom-cart-bar">
      <div class="cart-info" @click="$emit('toggle-cart')">
        <div class="cart-icon-wrapper">
          <span class="cart-icon">🛒</span>
          <span class="cart-count">{{ totalQuantity }}</span>
        </div>
        <div class="cart-details">
          <div class="cart-total">¥{{ totalPrice.toFixed(2) }}</div>
          <div class="delivery-info">满35元免配送费</div>
        </div>
      </div>
      <button 
        class="checkout-btn" 
        @click="$emit('checkout')" 
        :disabled="cart.length === 0"
      >
        去结算
      </button>
    </div>

    <!-- 分类侧边栏 -->
    <div class="category-sidebar" :class="{ show: showSidebar }">
      <div class="sidebar-header">
        <h3>商品分类</h3>
        <button class="close-btn" @click="$emit('close-sidebar')">×</button>
      </div>
      <div class="category-list">
        <div class="category-group">
          <h4>休闲零食</h4>
          <div class="category-items">
            <div 
              v-for="category in snackCategories" 
              :key="category.value"
              class="category-item" 
              @click="$emit('select-category', category.value)"
            >
              <span class="item-icon">{{ category.icon }}</span>
              <span>{{ category.label }}</span>
            </div>
          </div>
        </div>
        <div class="category-group">
          <h4>饮料酒水</h4>
          <div class="category-items">
            <div 
              v-for="category in drinkCategories" 
              :key="category.value"
              class="category-item" 
              @click="$emit('select-category', category.value)"
            >
              <span class="item-icon">{{ category.icon }}</span>
              <span>{{ category.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 购物车弹窗 -->
    <div class="cart-popup" :class="{ show: showCartPopup }">
      <div class="cart-popup-header">
        <h3>购物车</h3>
        <button class="clear-cart" @click="$emit('clear-cart')">清空</button>
      </div>
      <div class="cart-items">
        <div v-if="cart.length === 0" class="empty-state">
          <div class="empty-state-icon">🛒</div>
          <div class="empty-state-text">购物车是空的</div>
        </div>
        <div v-else>
          <div 
            v-for="item in cart" 
            :key="item.id"
            class="cart-item"
          >
            <div class="cart-item-image">{{ item.emoji }}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">{{ item.name }}</div>
              <div class="cart-item-price">¥{{ item.price.toFixed(2) }}</div>
              <div class="cart-item-quantity">
                <button class="quantity-btn" @click="$emit('update-quantity', item.id, -1)">-</button>
                <span class="quantity-value">{{ item.quantity }}</span>
                <button class="quantity-btn" @click="$emit('update-quantity', item.id, 1)">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="cart-popup-footer">
        <div class="total-info">
          <span class="total-label">合计：</span>
          <span class="total-amount">¥{{ totalPrice.toFixed(2) }}</span>
        </div>
        <button class="checkout-popup-btn" @click="$emit('checkout')">
          去结算({{ totalQuantity }})
        </button>
      </div>
    </div>

    <!-- 商品详情弹窗 -->
    <div class="product-detail" :class="{ show: showDetail }">
      <div class="detail-wrapper">
        <div class="detail-header">
          <button class="back-btn" @click="$emit('close-detail')">←</button>
          <span>商品详情</span>
        </div>
        <div class="detail-content">
          <div class="detail-image">
            {{ selectedProduct?.emoji }}
          </div>
          <div class="detail-info">
            <h2 class="detail-name">{{ selectedProduct?.name }}</h2>
            <div class="detail-price">
              <span class="current-price">¥{{ selectedProduct?.price.toFixed(2) }}</span>
            </div>
            <p class="detail-desc">{{ selectedProduct?.description }}</p>
          </div>
          <div class="detail-actions">
            <div class="quantity-control">
              <button class="quantity-btn" @click="$emit('change-detail-quantity', -1)">-</button>
              <span class="quantity-value">{{ detailQuantity }}</span>
              <button class="quantity-btn" @click="$emit('change-detail-quantity', 1)">+</button>
            </div>
            <button class="add-cart-btn" @click="$emit('add-from-detail')">
              加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 遮罩层 -->
    <div class="overlay" :class="{ show: showOverlay }" @click="$emit('close-all-popups')"></div>
  </div>
</template>

<script setup>
defineProps({
  cart: Array,
  totalQuantity: Number,
  totalPrice: Number,
  showSidebar: Boolean,
  showCartPopup: Boolean,
  showDetail: Boolean,
  showOverlay: Boolean,
  selectedProduct: Object,
  detailQuantity: Number,
  snackCategories: Array,
  drinkCategories: Array
})

defineEmits([
  'toggle-cart', 'checkout', 'clear-cart', 'update-quantity', 
  'close-sidebar', 'select-category', 'close-detail', 
  'change-detail-quantity', 'add-from-detail', 'close-all-popups'
])
</script>

<style scoped>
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

.category-sidebar {
  position: fixed;
  left: -100%;
  top: 0;
  bottom: 0;
  width: 280px;
  background: white;
  z-index: 2000;
  transition: left 0.3s ease;
  box-shadow: 2px 0 12px rgba(0,0,0,0.1);
}

.category-sidebar.show {
  left: 0;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sidebar-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #999;
  cursor: pointer;
}

.category-list {
  padding: 16px;
}

.category-group {
  margin-bottom: 20px;
}

.category-group h4 {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  font-weight: 500;
}

.category-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.category-item:hover {
  background: #f8f8f8;
}

.item-icon {
  font-size: 20px;
  width: 32px;
  text-align: center;
}

.cart-popup {
  position: fixed;
  bottom: -100%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 20px 20px 0 0;
  z-index: 2000;
  transition: bottom 0.3s ease;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}

.cart-popup.show {
  bottom: 0;
}

.cart-popup-header {
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cart-popup-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.clear-cart {
  background: none;
  border: none;
  color: #999;
  font-size: 14px;
  cursor: pointer;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px;
}

.cart-item {
  display: flex;
  padding: 16px 0;
  border-bottom: 1px solid #f8f8f8;
}

.cart-item-image {
  width: 60px;
  height: 60px;
  background: #fff8f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 12px;
}

.cart-item-info {
  flex: 1;
}

.cart-item-name {
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
}

.cart-item-price {
  font-size: 14px;
  color: #ff6b35;
  font-weight: 600;
  margin-bottom: 8px;
}

.cart-item-quantity {
  display: flex;
  align-items: center;
  gap: 8px;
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
}

.quantity-value {
  font-size: 14px;
  min-width: 20px;
  text-align: center;
}

.cart-popup-footer {
  padding: 16px 20px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.total-info {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.total-label {
  font-size: 14px;
  color: #666;
}

.total-amount {
  font-size: 18px;
  font-weight: 600;
  color: #ff6b35;
}

.checkout-popup-btn {
  background: #ff6b35;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.product-detail {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  z-index: 2000;
  transform: translateY(100%);
  transition: transform 0.3s ease;
}

.product-detail.show {
  transform: translateY(0);
}

.detail-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.detail-header {
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #333;
  cursor: pointer;
}

.detail-content {
  flex: 1;
  overflow-y: auto;
}

.detail-image {
  width: 100%;
  height: 300px;
  background: #fff8f5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 100px;
}

.detail-info {
  padding: 20px;
}

.detail-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.detail-price {
  font-size: 24px;
  color: #ff6b35;
  font-weight: 600;
  margin-bottom: 16px;
}

.detail-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 24px;
}

.detail-actions {
  position: sticky;
  bottom: 0;
  background: white;
  padding: 16px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 16px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f8f8f8;
  padding: 8px 16px;
  border-radius: 20px;
}

.quantity-control .quantity-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.quantity-control .quantity-value {
  font-size: 16px;
  min-width: 24px;
  text-align: center;
}

.add-cart-btn {
  flex: 1;
  background: #ff6b35;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1500;
  display: none;
}

.overlay.show {
  display: block;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

.empty-state-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-state-text {
  font-size: 14px;
}
</style>