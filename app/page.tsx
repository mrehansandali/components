import { Hero } from '@/components/modules/hero/hero'
import { LatestProducts } from '@/components/modules/latestProducts/latestProducts'
import { Suspense } from 'react';

const Home = () => {
  return (
    <>
      <Hero />

      <Suspense fallback={<p>Loading Products...</p>}>
        <LatestProducts />
      </Suspense>
    </>
  )
}

export default Home