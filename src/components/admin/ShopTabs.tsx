import Link from 'next/link';

export default function ShopTabs({ on }: { on: 'products' | 'orders' }) {
  const cls = (k: string) => `btn-sm ${on === k ? 'btn-primary' : 'btn-outline'}`;
  return (
    <div className="mb-5 flex gap-2">
      <Link href="/admin/shop" className={cls('products')}>Products</Link>
      <Link href="/admin/shop/orders" className={cls('orders')}>Orders</Link>
    </div>
  );
}
