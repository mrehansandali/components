import Slider from "@/components/common/slider/slider"
import { getLatestProducts } from "@/services/product"

export const LatestProducts = async () => {
  const products = await getLatestProducts();

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold mb-6">Latest Products</h2>
      
      <Slider 
        items={products} 
        renderItem={products}
      />
    </section>
  );
};