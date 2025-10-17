// orders.js
export const orders = [];

// Generate ID unik sederhana
function generateId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

// Tambah pesanan baru
export function addOrder(customerName, items) {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const newOrder = {
    id: generateId(),
    customerName,
    items,
    totalPrice,
    status: 'Menunggu'
  };
  orders.push(newOrder);
  return newOrder;
}

// Ubah status pesanan
export function updateOrderStatus(orderId, status) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    return order;
  }
  return null;
}

// Hitung total revenue dari pesanan yang selesai
export function calculateTotalRevenue() {
  return orders
    .filter(o => o.status === 'Selesai')
    .reduce((sum, o) => sum + o.totalPrice, 0);
}

// Hapus pesanan
export function deleteOrder(orderId) {
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    return orders.splice(index, 1)[0];
  }
  return null;
}
