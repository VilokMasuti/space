/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function CouponCard({ coupon, onCopy }: any) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.name);
    setCopied(true);
    onCopy(coupon.name);
    setTimeout(() => setCopied(false), 2000);
  };

  const baseCardClasses =
    'rounded-lg border border-[#E5E5E5] bg-[#FDF9F7] transition-all hover:shadow-md overflow-hidden';

  const copyButtonClasses =
    'h-8 px-3 text-[#B4723B] hover:text-[#A65D3F] hover:bg-orange-50 cursor-pointer';

  return (
    <div
      className={cn(
        baseCardClasses,
        coupon.layout === 'horizontal' ? 'flex items-stretch' : 'flex'
      )}
    >
      {/* Discount strip */}
      <div
        className={cn(
          coupon.bgColor,
          coupon.textColor,
          'w-24 flex items-center justify-center p-4 flex-shrink-0 border-r-2 border-dashed '
        )}
      >
        <div
          className={cn(
            'text-center font-bold text-2xl',
            coupon.layout === 'vertical' ? '-rotate-90 whitespace-nowrap cursor-pointer' : ''
          )}
        >
          {coupon.discount}
        </div>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-[#fcf2ed]">
        <div>
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-[#B4723B] text-lg">{coupon.name}</h3>
            <Button onClick={handleCopy} variant="ghost" size="sm" className={copyButtonClasses}>
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-1" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-1" /> Copy
                </>
              )}
            </Button>
          </div>
          <p className="text-sm text-gray-600 mb-3">{coupon.description}</p>
        </div>
        <button className="text-[#B4723B] text-sm font-medium hover:underline text-left cursor-pointer">
          Read more
        </button>
      </div>
    </div>
  );
}
