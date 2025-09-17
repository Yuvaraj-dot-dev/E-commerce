import Image from 'next/image'
import React from 'react'

const ProductDetail = ({ product }: { product: any }) => {
  console.log('product', product)
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 md:px-10">
      <div className="max-w-6xl mx-auto bg-transparent md:bg-white rounded-lg shadow-none
      md:shadow-md
       p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="w-full flex justify-center items-center">
          <Image
            src={product?.image}
            alt={product?.title}
            width={400}
            height={400}
            className="object-contain max-h-96"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">{product?.title}</h1>
            <p className="text-gray-600 mb-4">{product?.description}</p>
            <p className="text-xl font-semibold text-green-600">${product?.price}</p>
          </div>

          <button
            className="mt-6 w-full bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 transition duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
