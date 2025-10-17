class Item {
  constructor(id, name, quantity, price) {
    this.id = id;
    this.name = name;
    this.quantity = quantity;
    this.price = price;
  }

  // Method untuk memperbarui detail item
  updateDetails({ name, quantity, price }) {
    if (name !== undefined) this.name = name;
    if (quantity !== undefined) this.quantity = quantity;
    if (price !== undefined) this.price = price;
  }

  // Method untuk menampilkan detail item dalam format string
  displayDetails() {
    return `ID: ${this.id}, Name: ${this.name}, Quantity: ${this.quantity}, Price: ${this.price}`;
  }
}

// Jangan hapus kode di bawah ini!
export default Item;
