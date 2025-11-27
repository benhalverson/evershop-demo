import React from 'react';

type CartItemType = {
  id: string;
  productId: string;
  productName: string;
  productImage?: string;
  quantity: number;
  price: number;
  subtotal: number;
};

type CartItemDetailsProps = {
  cartItem?: CartItemType;
};

export default function CartItemDetails({ cartItem }: CartItemDetailsProps) {
  if (!cartItem) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Item Not Found</h2>
          <p className="text-gray-600 mb-8">The cart item you're looking for doesn't exist.</p>
          <a
            href="/cart"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Back to Cart
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li>
            <a href="/" className="hover:text-blue-600 transition-colors">
              Home
            </a>
          </li>
          <li>/</li>
          <li>
            <a href="/cart" className="hover:text-blue-600 transition-colors">
              Cart
            </a>
          </li>
          <li>/</li>
          <li className="text-gray-800 font-semibold">{cartItem.productName}</li>
        </ol>
      </nav>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Product Image */}
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {cartItem.productImage ? (
              <img
                src={cartItem.productImage}
                alt={cartItem.productName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20" aria-label="Product placeholder">
                  <title>Product image placeholder</title>
                  <path
                    fillRule="evenodd"
                    d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {cartItem.productName}
            </h1>

            <div className="mb-6">
              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                In Stock
              </span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between pb-4 border-b">
                <span className="text-gray-600 font-medium">Product ID</span>
                <span className="text-gray-800 font-semibold">{cartItem.productId}</span>
              </div>
              
              <div className="flex items-center justify-between pb-4 border-b">
                <span className="text-gray-600 font-medium">Cart Item ID</span>
                <span className="text-gray-800 font-semibold">{cartItem.id}</span>
              </div>

              <div className="flex items-center justify-between pb-4 border-b">
                <span className="text-gray-600 font-medium">Unit Price</span>
                <span className="text-2xl font-bold text-gray-800">
                  ${cartItem.price.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between pb-4 border-b">
                <span className="text-gray-600 font-medium">Quantity in Cart</span>
                <div className="flex items-center gap-3">
                  <button type="button" className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors flex items-center justify-center">
                    -
                  </button>
                  <span className="text-xl font-bold text-gray-800 min-w-[2rem] text-center">
                    {cartItem.quantity}
                  </span>
                  <button type="button" className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors flex items-center justify-center">
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 bg-blue-50 px-4 rounded-lg">
                <span className="text-lg font-semibold text-gray-700">Subtotal</span>
                <span className="text-3xl font-bold text-blue-600">
                  ${cartItem.subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 mt-auto">
              <button type="button" className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300">
                Update Quantity
              </button>
              
              <button type="button" className="w-full bg-red-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors duration-300">
                Remove from Cart
              </button>

              <a
                href="/cart"
                className="block w-full text-center bg-gray-200 text-gray-800 py-4 rounded-lg font-semibold text-lg hover:bg-gray-300 transition-colors duration-300"
              >
                Back to Cart
              </a>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 p-8 border-t">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20" aria-label="Free shipping">
                <title>Free shipping icon</title>
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                <path d="M3 4a1 1 0 00-1 1v1a1 1 0 001 1h1l1.68 5.39A3 3 0 008.38 15H15a1 1 0 000-2H8.38a1 1 0 01-.97-.76L6.16 9H15a1 1 0 00.95-.68L17.2 4H3z" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Free Shipping</h3>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20" aria-label="Fast delivery">
                <title>Fast delivery icon</title>
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Fast Delivery</h3>
                <p className="text-sm text-gray-600">2-3 business days</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20" aria-label="Quality guaranteed">
                <title>Quality guaranteed icon</title>
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Quality Guaranteed</h3>
                <p className="text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};

export const query = `
  query Query($id: ID!) {
    cartItem(id: $id) {
      id
      productId
      productName
      productImage
      quantity
      price
      subtotal
    }
  }
`;
