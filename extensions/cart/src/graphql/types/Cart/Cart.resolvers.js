// Sample cart data - in production, this would come from a database
const cartItems = [
  {
    id: '1',
    productId: '101',
    productName: 'Wireless Headphones',
    productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    quantity: 2,
    price: 79.99,
    subtotal: 159.98
  },
  {
    id: '2',
    productId: '102',
    productName: 'Smart Watch',
    productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    quantity: 1,
    price: 299.99,
    subtotal: 299.99
  },
  {
    id: '3',
    productId: '103',
    productName: 'Laptop Stand',
    productImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    quantity: 1,
    price: 49.99,
    subtotal: 49.99
  },
  {
    id: '4',
    productId: '104',
    productName: 'USB-C Cable',
    productImage: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400',
    quantity: 3,
    price: 12.99,
    subtotal: 38.97
  }
];

export default {
  Query: {
    cart: () => {
      const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
      
      return {
        id: 'cart-1',
        items: cartItems,
        itemCount,
        totalAmount,
        currency: 'USD'
      };
    },
    cartItem: (_root, { id }) => {
      return cartItems.find((item) => item.id === id);
    }
  },
  Cart: {
    id: (cart) => cart.id,
    items: (cart) => cart.items,
    itemCount: (cart) => cart.itemCount,
    totalAmount: (cart) => cart.totalAmount,
    currency: (cart) => cart.currency
  },
  CartItem: {
    id: (item) => item.id,
    productId: (item) => item.productId,
    productName: (item) => item.productName,
    productImage: (item) => item.productImage,
    quantity: (item) => item.quantity,
    price: (item) => item.price,
    subtotal: (item) => item.subtotal
  }
};
