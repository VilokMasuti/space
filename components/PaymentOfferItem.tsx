/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function PaymentOffer({ offer }: any) {
  return (
    <div className=" rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex">
        <div
          className={cn(
            offer.bgColor,
            offer.textColor,
            'w-24 flex items-center justify-center p-4 flex-shrink-0 border-r-2 border-dashed'
          )}
        >
          <div className="text-center -rotate-90 whitespace-nowrap">
            <div className="text-xl font-bold">{offer.discount}</div>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between bg-[#fcf2ed]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8  rounded flex items-center justify-center">
                <div className="w-6 h-6 ">
                  <Image alt="loo" src="/hdfc.png" width={20} height={20} />
                </div>
              </div>
              <h3 className="font-bold text-gray-900">{offer.bank}</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">{offer.description}</p>
          </div>
          <button className="text-[#C86F47] text-sm font-medium hover:underline text-left cursor-pointer">
            Read more
          </button>
        </div>
      </div>
    </div>
  );
}
