/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function BonusGiftCardBox({ onClaim, claimSuccess }: any) {
  return (
    <div className=" rounded-xl border-2 shadow-sm hover:shadow-md transition-all p-6 mb-4 text-left">
      {/* Heading text */}
      <p className="text-lg font-bold text-gray-700 mb-1">Bonus gift cards:</p>

      <div className="flex items-center mb-4">
        {/* Left (text section) */}
        <div className="flex-1">
          <div className="text-lg font-semibold text-[#B4723B] font-sans">
            Assured vouchers up to
          </div>
          <div className="text-3xl font-bold font-sans text-[#B4723B] flex items-center gap-2">
            ₹1000{' '}
            <span role="img" aria-label="sparkle">
              ✨
            </span>
            <span role="img" aria-label="sparkle">
              ✨
            </span>
          </div>
          <div className="text-base text-gray-500 mt-1">of trending brands</div>
        </div>
        {/* Right (illustration/gift cards stack) */}
        <div className="flex-shrink-0 ml-4 relative w-[120px] h-[80px]">
          <Image
            src="/gift.png"
            alt="Gift cards"
            width={120}
            height={80}
            className="absolute bottom-0 right-0 w-[120px] h-[80px] object-contain"
            priority
          />
        </div>
      </div>

      {/* Button - moved outside the flex container */}
      <Button
        onClick={onClaim}
        className="w-full md:w-[15rem] bg-[#C86F47] hover:bg-[#A65D3F] text-white font-medium h-11   hover:bg-[#874d29]py-4 shadow-none transition-colors cursor-pointer"
      >
        {claimSuccess ? 'Claimed! ✓' : 'Claim gift cards »'}
      </Button>
    </div>
  );
}
