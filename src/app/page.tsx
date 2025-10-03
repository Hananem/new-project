
import Link from 'next/link';

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center">
        <h1 className="text-4xl font-bold">Welcome to My Store</h1>
        <Link href="/shop" className="bg-[#D63384] text-white px-6 py-3 rounded-lg">
          Go to Shop
        </Link>
      </main>
    </div>
  );
}