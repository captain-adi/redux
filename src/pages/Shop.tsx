import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { fetchStoreItems } from "../redux/slice/storeSlice";

function Shop() {
  const dispatch = useDispatch<AppDispatch>();
  const { products, loading, error } = useSelector(
    (state: RootState) => state.storeSlice
  );

  useEffect(() => {
    dispatch(fetchStoreItems());
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return (
      <div className="w-full text-center text-red-600 py-8">Error: {error}</div>
    );
  }
  return (
    <div className="flex  justify-center items-center flex-wrap gap-5">
      {products.map((items) => {
        return (
          <div key={items.id}>
            <ProductCard product={items} />
          </div>
        );
      })}
    </div>
  );
}

export default Shop;
