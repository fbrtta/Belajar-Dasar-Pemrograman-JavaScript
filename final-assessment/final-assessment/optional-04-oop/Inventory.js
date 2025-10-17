class Inventory {
  constructor() {
    this.items = [];
  }

  // Menambahkan item ke inventory
  addItem(item) {
    this.items.push(item);
  }

  // Menghapus item berdasarkan id
  removeItem(id) {
    this.items = this.items.filter(item => item.id !== id);
  }

  // Mengembalikan string detail semua item
  listItems() {
    return this.items.map(item => item.displayDetails()).join('\n');
  }
}

// Jangan hapus kode di bawah ini!
export default Inventory;
