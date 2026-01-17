import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import type { StoreItems } from "../type/types";
import { addToCart } from "../redux/slice/cartSlice";

function ProductCard({ product }: { product: StoreItems }) {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <div
      key={product.id}
      className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative w-full h-56 bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="p-5 space-y-3">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-indigo-600">${product.price}</p>

          <button
            className="bg-indigo-600 cursor-pointer text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors duration-300"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
