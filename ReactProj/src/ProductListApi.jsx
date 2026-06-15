import React, { useState } from "react";
import axios from "axios";

function ProductsListApi() {
  const [products, setProducts] = useState([]);

  if (products.length === 0) {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-5xl font-bold text-blue-500 text-center mb-10">
        Product List
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full bg-gray-200 h-52 m-4 mr-4 shadow-md rounded-2xl object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2 line-clamp-1">
                {product.title}
              </h2>

              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">
                  ${product.price}
                </span>

                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Buy Now
                </button>
              </div>

              <div className="mt-3 text-sm text-yellow-500">
                rating: {product.rating}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsListApi;