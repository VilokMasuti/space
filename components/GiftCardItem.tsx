/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useState } from 'react';
export function GiftCardItem({ card, onCollect }: any) {
  const [collected, setCollected] = useState(false);

  const handleCollect = () => {
    setCollected(true);
    onCollect(card.brand);
    setTimeout(() => setCollected(false), 2000);
  };

  return (
    <div className="bg-[#FDF9F7] rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden p-2">
      <div className="flex">
        <div
          className={cn(
            card.bgColor,
            card.textColor,
            'w-24 flex items-center justify-center p-4 flex-shrink-0 border-r-2 border-dashed '
          )}
        >
          <div className="text-center -rotate-90 whitespace-nowrap">
            <div className="text-2xl font-bold">{card.amount}</div>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between bg-[#fcf2ed]">
          <div>
            <div className="flex items-start justify-between mb-2  ">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    'w-8 h-8 rounded flex items-center justify-center font-bold',
                    card.bgColor === '' ? '' : ''
                  )}
                >
                  <Image
                    src={card.logo}
                    alt={`${card.brand} logo`}
                    width={32}
                    height={32}
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <h3 className="font-bold text-gray-900">{card.brand}</h3>
              </div>
              <Button
                onClick={handleCollect}
                variant="ghost"
                size="sm"
                className={cn(
                  'h-8 px-3 font-medium cursor-pointer',
                  collected
                    ? 'text-green-600 hover:text-green-700'
                    : 'text-[#C86F47] hover:text-[#A65D3F] hover:bg-orange-50'
                )}
              >
                {collected ? 'Collected!' : 'Collect'}
              </Button>
            </div>
            <p className="text-sm text-gray-600 mb-3">{card.description}</p>
          </div>
          <button className="text-[#C86F47] cursor-pointer text-sm font-medium hover:underline text-left">
            Read more
          </button>
        </div>
      </div>
    </div>
  );
}
