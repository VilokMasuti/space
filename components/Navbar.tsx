import { Menu } from 'lucide-react';
import Image from 'next/image';

const Navbar = () => {
  return (
    <header className="bg-[#FDF9F7] border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="SPACEZ Logo" width={70} height={70} className="" />
          </div>
          <button className="p-2 hover:bg-white/50 rounded-lg transition-colors lg:hidden">
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
