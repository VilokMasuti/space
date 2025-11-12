/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { BonusGiftCardBox } from '@/components/BonusGiftCardBox';
import { CouponCard } from '@/components/CouponCard';
import { GiftCardItem } from '@/components/GiftCardItem';
import Navbar from '@/components/Navbar';
import { PaymentOffer } from '@/components/PaymentOfferItem';
import { Button } from '@/components/ui/button';
import { cn, GIFT_CARDS, PAYMENT_OFFERS, SITE_COUPONS } from '@/lib/utils';
import { Calendar, Heart, Home, Search, User } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '../AuthContext/AuthContext';

export default function App() {
  const { isAuthenticated, signIn, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('coupons');
  const [successMessage, setSuccessMessage] = useState('');
  const [claimSuccess, setClaimSuccess] = useState(false);

  const handleCopy = (code: any) => {
    setSuccessMessage(`Coupon code "${code}" copied to clipboard!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleCollect = (brand: any) => {
    setSuccessMessage(`${brand} gift voucher collected successfully!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleClaimGiftCards = () => {
    setClaimSuccess(true);
    setSuccessMessage('Gift cards claimed successfully!');
    setTimeout(() => {
      setClaimSuccess(false);
      setSuccessMessage('');
    }, 3000);
  };

  const handleUnlockOffers = () => {
    setSuccessMessage('Payment offers unlocked successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDF9F7]  flex flex-col font-sans">
      {/* Header */}
      <Navbar />

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-500 text-white px-4 py-3 text-center text-sm font-medium animate-in slide-in-from-top">
          {successMessage}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Title */}
        <h2 className="text-2xl font-medium text-[#4B4E4B] mb-4 font-sans">Offers</h2>
        {isAuthenticated && (
          <p className="text-[#4B4E4B] text-sm font-sans">
            Book directly with us to get exclusive benefits{' '}
          </p>
        )}

        {/* Sign In Prompt - Only show when NOT authenticated */}
        {!isAuthenticated && (
          <div className="bg-[#FDF9F7] rounded-xl p-4 mb-6 shadow-sm border border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center font-sans">
              Sign in to unlock exclusive additional rewards
            </p>
            <Button
              onClick={signIn}
              className="w-full bg-[#C86F47] hover:bg-[#A65D3F] cursor-pointer text-white font-medium h-11 font-sans"
            >
              Sign in
            </Button>
          </div>
        )}

        <div className="flex gap-1 mb-6 bg-[#FDF9F7] p-1 cursor-pointer">
          {['coupons', 'giftcards', 'payment'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'flex-1 py-2.5 px-4 text-sm font-medium transition-all border-b-2 border-transparent',
                activeTab === tab
                  ? '  text-black border-b-2 border-[#B4723B] '
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              {tab === 'coupons' ? 'Coupons' : tab === 'giftcards' ? 'Giftcards' : 'Payment Offers'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-6 pb-24">
          {/* Coupons Tab */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#4B4E4B] mb-4 font-sans">
                  Sitewide coupons:
                </h3>
                <div className="space-y-4">
                  {SITE_COUPONS.map(coupon => (
                    <CouponCard key={coupon.id} coupon={coupon} onCopy={handleCopy} />
                  ))}
                </div>
              </div>

              {/* Show Bonus Gift Cards and Claim button ONLY when signed in */}

              <>
                <BonusGiftCardBox onClaim={handleClaimGiftCards} claimSuccess={claimSuccess} />

                {/* Payment Offers Section - Using actual image from Figma */}
                <div className="max-w-7xl mx-auto">
                  <h3 className="text-lg  font-medium text-black mb-1 font-sans">
                    Payment offers:
                  </h3>

                  {/* Card */}
                  <div className="  rounded-lg border-2 shadow-sm hover:shadow-md transition-all p-6 flex mt-1 md:flex-row items-center md:items-stretch gap-6 mb-1 bg-[#FDF9F7">
                    <div className="flex-1 flex flex-col justify-between text-center md:text-left ] ">
                      <div>
                        <p className="text-lg font-semibold text-gray-900 mb-1">
                          Save more on your bookings
                        </p>
                        <p className="text-sm text-gray-700 mb-3 font-sans">
                          Upto <span className="font-bold text-[#B4723B]">15% Off</span> on select
                          payment methods
                        </p>
                      </div>
                      <Button
                        onClick={handleUnlockOffers}
                        className="w-full md:w-[15rem] bg-[#C86F47] hover:bg-[#A65D3F] text-white font-medium h-11 "
                      >
                        Unlock offers »
                      </Button>
                    </div>
                    <div className="flex-shrink-0 flex justify-center md:justify-start">
                      <Image
                        src="/payment.png"
                        alt="Payment Offers"
                        width={90}
                        height={90}
                        className=" "
                      />
                    </div>
                  </div>
                </div>
              </>
            </div>
          )}

          {/* Gift Cards Tab */}
          {activeTab === 'giftcards' && (
            <div>
              <div className="space-y-4 mb-4">
                <h3 className="text-lg font-bold text-[#4B4E4B] mb-4">Sitewide coupons:</h3>
                {SITE_COUPONS.map(coupon => (
                  <CouponCard key={coupon.id} coupon={coupon} onCopy={handleCopy} />
                ))}
                <div className=" mt-10">
                  <h3 className="text-lg font-medium text-[#4B4E4B]  mb-2">Bonus gift cards:</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {isAuthenticated
                      ? 'Collect multiples of these'
                      : 'Sign in to view all gift cards'}
                  </p>
                  {GIFT_CARDS.map(card => (
                    <GiftCardItem key={card.id} card={card} onCollect={handleCollect} />
                  ))}
                </div>
              </div>

              {isAuthenticated && (
                <>
                  <BonusGiftCardBox onClaim={handleClaimGiftCards} claimSuccess={claimSuccess} />
                  <div className="   rounded-xl border-2 shadow-sm hover:shadow-md transition-all p-6 mb-4 text-left">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Payment offers:</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {isAuthenticated
                        ? 'Save more on your bookings'
                        : 'Sign in to view all payment offers'}
                    </p>
                    <div className="space-y-4">
                      {PAYMENT_OFFERS.map(offer => (
                        <PaymentOffer key={offer.id} offer={offer} />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Payment Offers Tab */}
          {activeTab === 'payment' && (
            <div className="rounded-xl border-2 shadow-sm hover:shadow-md transition-all p-6 mb-4 text-left">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Payment offers:</h3>
              <p className="text-sm text-gray-600 mb-4">
                {isAuthenticated
                  ? 'Save more on your bookings'
                  : 'Sign in to view all payment offers'}
              </p>
              <div className="space-y-4">
                {PAYMENT_OFFERS.map(offer => (
                  <PaymentOffer key={offer.id} offer={offer} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#FDF9F7] border-t border-gray-200 shadow-lg z-50 cursor-pointer">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around h-16">
            <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors">
              <Search className="w-5 h-5" />
              <span className="text-xs font-medium cursor-pointer">Explore</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-[#C86F47] transition-colors">
              <div className="relative">
                <Home className="w-5 h-5" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#C86F47] rounded-full"></div>
              </div>
              <span className="text-xs font-medium cursor-pointer">Offers</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
              <Calendar className="w-5 h-5" />
              <span className="text-xs font-medium cursor-pointer">Bookings</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
              <Heart className="w-5 h-5" />
              <span className="text-xs font-medium">Wishlist</span>
            </button>
            {isAuthenticated ? (
              <button
                onClick={signOut}
                className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="text-xs font-medium cursor-pointer">Profile</span>
              </button>
            ) : (
              <button
                onClick={signIn}
                className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="text-xs font-medium cursor-pointer">Sign in</span>
              </button>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
