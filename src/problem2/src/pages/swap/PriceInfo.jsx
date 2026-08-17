import React, { useState } from 'react';
import { SwapOutlined } from '@ant-design/icons';

const PriceInfo = ({ fromToken, toToken, priceMap }) => {
  const [inverted, setInverted] = useState(false);

  const fPrice = priceMap[fromToken];
  const tPrice = priceMap[toToken];

  if (!fPrice || !tPrice) return null;

  const rate = inverted ? tPrice / fPrice : fPrice / tPrice;
  const label = inverted ? `1 ${toToken} = ` : `1 ${fromToken} = `;
  const unit = inverted ? fromToken : toToken;

  return (
    <div className='mt-4 px-2 flex items-center gap-2 text-sm text-gray-500 font-medium'>
      <span>With price</span>
      <div
        onClick={() => setInverted(!inverted)}
        className='flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg cursor-pointer hover:bg-gray-200 transition-all text-gray-800'
      >
        <span>
          {label}
          {rate.toLocaleString(undefined, { maximumFractionDigits: 6 })}
          {` ${unit}`}
        </span>
        <SwapOutlined className='text-[10px] text-primary' />
      </div>
    </div>
  );
};

export default PriceInfo;
