import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex justify-between items-center w-full px-6 md:px-12 h-24 relative z-50">
      <Link href="/" className="flex items-center gap-3 group cursor-pointer block">
        <img 
          src="/logo.png" 
          alt="sashafile" 
          className="h-20 md:h-28 lg:h-32 w-auto object-contain group-hover:scale-105 group-hover:rotate-2 transition-transform drop-shadow-[0_4px_4px_rgba(0,0,0,0.15)]" 
        />
      </Link>
    </header>
  );
}
