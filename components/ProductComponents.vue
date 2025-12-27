<template>
  <div>
    <!-- 顶部搜索栏 -->
    <header class="search-header">
      <div class="logo-area">
        <span class="logo-text">🥨 好饱零食</span>
      </div>
      <div class="search-box" @click="$emit('open-search')">
        <span class="search-icon">🔍</span>
        <span class="search-placeholder">搜索你想要的零食</span>
      </div>
      <div class="menu-btn" @click="$emit('show-menu')">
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
            @click="$emit('switch-category', tab.value)"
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
            @click="$emit('show-detail', product)"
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
                  @click.stop="$emit('add-to-cart', product.id)"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="load-more" @click="$emit('load-more')" v-if="hasMoreProducts">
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
            @click="$emit('show-detail', product)"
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
                  @click.stop="$emit('add-to-cart', product.id)"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
defineProps({
  categoryTabs: Array,
  currentCategory: String,
  countdown: String,
  displayedProducts: Array,
  likeProducts: Array,
  hasMoreProducts: Boolean
})

defineEmits(['open-search', 'show-menu', 'switch-category', 'show-detail', 'add-to-cart', 'load-more'])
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
}

.main-content {
  margin-top: 60px;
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
</style>