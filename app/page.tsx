import { getProducts, getBanners } from '@/lib/storage';
import CatalogPage from '@/components/CatalogPage';
import { getCategories, getTags, getSuppliers, getLatestImport } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await getProducts();
  const [categories, tags, suppliers, banners, latestImport] = await Promise.all([
    getCategories(),
    getTags(),
    getSuppliers(),
    getBanners(),
    getLatestImport()
  ]);

  const lastUpdate = latestImport
    ? new Date(latestImport.createdAt).toLocaleString('id-ID', {
        dateStyle: 'short',
        timeStyle: 'short',
        timeZone: 'Asia/Jakarta',
      })
    : null;

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-8">
      <CatalogPage 
        products={products} 
        categories={categories} 
        tags={tags} 
        suppliers={suppliers} 
        banners={banners} 
        lastUpdate={lastUpdate}
      />
    </div>
  );
}
