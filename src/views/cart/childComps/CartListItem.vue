<template>
  <div id="shop-item">
    <div class="item-selector">
      <CheckButton @checkBtnClick="checkedChange" v-model="itemInfo.checked"></CheckButton>
    </div>
    <div class="item-img">
      <img :src="itemInfo.imgURL" alt="商品图片">
    </div>
    <div class="item-info">
      <div class="item-title">{{itemInfo.title}}</div>
      <div class="item-desc">商品描述: {{itemInfo.desc}}</div>
      <div class="info-bottom">
        <div class="item-price left">¥{{itemInfo.newPrice}}</div>
        <div class="item-actions right">
          <div class="item-count">
            <button class="count-btn" @click="decreaseCount" :disabled="itemInfo.count <= 1">-</button>
            <span class="count">{{itemInfo.count}}</span>
            <button class="count-btn" @click="increaseCount">+</button>
          </div>
          <button class="delete-btn" @click="deleteItem">删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import CheckButton from './CheckButton'

  export default {
    name: "ShopCartItem",
    props: {
      itemInfo: Object
    },
    components: {
      CheckButton
    },
    methods: {
      checkedChange: function () {
        this.itemInfo.checked = !this.itemInfo.checked;
      },
      increaseCount() {
        this.$store.commit('increaseCount', this.itemInfo.iid)
      },
      decreaseCount() {
        if (this.itemInfo.count > 1) {
          this.$store.commit('decreaseCount', this.itemInfo.iid)
        }
      },
      deleteItem() {
        if (confirm('确定要删除这个商品吗？')) {
          this.$store.commit('deleteCart', this.itemInfo.iid)
        }
      }
    }
  }
</script>

<style scoped>
  #shop-item {
    width: 100%;
    display: flex;
    font-size: 0;
    padding: 5px;
    border-bottom: 1px solid #ccc;
  }

  .item-selector {
    width: 14%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .item-title, .item-desc {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .item-img {
    padding: 5px;
    /*border: 1px solid #ccc;*/
  }

  .item-img img {
    width: 80px;
    height: 100px;
    display: block;
    border-radius: 5px;
  }

  .item-info {
    font-size: 17px;
    color: #333;
    padding: 5px 10px;
    position: relative;
    overflow: hidden;
  }

  .item-info .item-desc {
    font-size: 14px;
    color: #666;
    margin-top: 15px;
  }

  .info-bottom {
    margin-top: 10px;
    position: absolute;
    bottom: 10px;
    left: 10px;
    right: 10px;
  }

  .info-bottom .item-price {
    color: orangered;
  }

  .item-count {
    display: flex;
    align-items: center;
  }

  .count-btn {
    width: 24px;
    height: 24px;
    border: 1px solid #ccc;
    background-color: #fff;
    border-radius: 4px;
    font-size: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  .count-btn:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }

  .count {
    margin: 0 10px;
    min-width: 20px;
    text-align: center;
  }

  .item-actions {
    display: flex;
    align-items: center;
  }

  .delete-btn {
    margin-left: 15px;
    background-color: #ff4444;
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 3px 10px;
    font-size: 12px;
    cursor: pointer;
  }
</style>
