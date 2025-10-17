// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// Variabel untuk menyimpan data orders
let orders = [];

// Fungsi untuk menambahkan order baru
function addOrder(customerName, items) {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const newOrder = {
    id: generateUniqueId(),
    customerName,
    items,
    totalPrice,
    status: 'Menunggu'
  };
  orders.push(newOrder);
  return newOrder;
}

// Fungsi untuk memperbarui status order
function updateOrderStatus(orderId, status) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    return order;
  }
  return null;
}

// Fungsi untuk menghitung total revenue dari pesanan yang selesai
function calculateTotalRevenue() {
  return orders
    .filter(o => o.status === 'Selesai')
    .reduce((sum, o) => sum + o.totalPrice, 0);
}

// Fungsi untuk menghapus order
function deleteOrder(id) {
  const index = orders.findIndex(o => o.id === id);
  if (index !== -1) {
    return orders.splice(index, 1)[0];
  }
  return null;
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };
