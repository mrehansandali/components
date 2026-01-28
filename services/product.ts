
export const getLatestProducts = async () => {
  const res = await fetch("https://dummyjson.com/products", {
    next: { 
      revalidate: 86400 // 1 hour ISR
    },
  });

  if (!res.ok) throw new Error('Failed to fetch products');

  const data = await res.json();
  
  return data.products.slice(0, 10); 
};