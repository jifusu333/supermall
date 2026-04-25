const mutations = {
  addCart(state, info) {
    const oldInfo = state.cartList.find(item => item.iid === info.iid)

    if (oldInfo) {
      oldInfo.count += 1
    } else {
      const cartItem = {
        iid: info.iid,
        title: info.title,
        desc: info.desc || '商品描述',
        newPrice: info.price,
        imgURL: info.img || info.image || (info.show && info.show.img) || '',
        count: 1,
        checked: true
      }
      state.cartList.push(cartItem)
    }
  },
  increaseCount(state, iid) {
    const item = state.cartList.find(item => item.iid === iid)
    if (item) {
      item.count += 1
    }
  },
  decreaseCount(state, iid) {
    const item = state.cartList.find(item => item.iid === iid)
    if (item && item.count > 1) {
      item.count -= 1
    }
  },
  deleteCart(state, iid) {
    const index = state.cartList.findIndex(item => item.iid === iid)
    if (index !== -1) {
      state.cartList.splice(index, 1)
    }
  }
}

export default mutations

