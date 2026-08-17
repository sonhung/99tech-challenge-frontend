import React, { useState, useMemo, useEffect } from 'react';
import { Card, Button } from 'antd';
import { SwapOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';
import { getTokenPriceService } from '@/services/prices';
import InputCard from './InputCard';
import PriceInfo from './PriceInfo';

const SwapForm = ({ prices, onSwap, isSubmitting }) => {
  const priceMap = useMemo(() => {
    return (prices || []).reduce((acc, item) => {
      acc[item.currency] = item.price;
      return acc;
    }, {});
  }, [prices]);

  const [fromToken, setFromToken] = useState('ETH');
  const [toToken, setToToken] = useState('USDC');
  const [fromAmount, setFromAmount] = useState(0);
  const [toAmount, setToAmount] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateSwap = async (amount, fToken, tToken) => {
    if (!amount || amount <= 0) {
      setToAmount(0);
      setIsCalculating(false);
      return;
    }
    setIsCalculating(true);
    try {
      const result = await getTokenPriceService(amount, fToken, tToken);
      setToAmount(result);
    } finally {
      setIsCalculating(false);
    }
  };

  const debouncedCalculate = useMemo(
    () =>
      debounce((amount, fToken, tToken) => {
        calculateSwap(amount, fToken, tToken);
      }, 500),
    [],
  );

  useEffect(() => {
    return () => {
      debouncedCalculate.cancel();
    };
  }, [debouncedCalculate]);

  const handleFromChange = (val) => {
    const value = val || 0;
    setFromAmount(value);
    if (value > 0) {
      setIsCalculating(true);
      debouncedCalculate(value, fromToken, toToken);
    } else {
      setToAmount(0);
      debouncedCalculate.cancel();
      setIsCalculating(false);
    }
  };

  const handleReverse = () => {
    debouncedCalculate.cancel();

    const newFromToken = toToken;
    const newToToken = fromToken;
    const currentAmount = fromAmount;

    setFromToken(newFromToken);
    setToToken(newToToken);

    if (currentAmount > 0) {
      calculateSwap(currentAmount, newFromToken, newToToken);
    } else {
      setToAmount(0);
    }
  };

  const tokenOptions = useMemo(() => {
    return Object.keys(priceMap).map((symbol) => ({
      value: symbol,
      label: (
        <div className='flex items-center gap-2'>
          <img
            src={`https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${symbol}.svg`}
            alt={symbol}
            className='w-5 h-5'
            onError={(e) => (e.target.style.display = 'none')}
          />
          {symbol}
        </div>
      ),
    }));
  }, [priceMap]);

  return (
    <Card
      title={<div className='text-primary'>Swap Token</div>}
      className='w-[450px] shadow-xl mx-auto mt-10 rounded-2xl'
    >
      <div className='flex flex-col gap-2 relative'>
        <InputCard
          label='From'
          value={fromAmount}
          onChange={handleFromChange}
          token={fromToken}
          onTokenChange={(v) => {
            setFromToken(v);
            calculateSwap(fromAmount, v, toToken);
          }}
          tokenOptions={tokenOptions}
        />

        <div className='flex justify-center -my-6 z-10'>
          <Button
            shape='circle'
            size='large'
            icon={<SwapOutlined rotate={90} className='text-primary' />}
            onClick={handleReverse}
            className='shadow-lg border-4 border-white hover:scale-110 transition-transform flex items-center justify-center bg-white'
          />
        </div>

        <InputCard
          label='To'
          readOnly
          value={toAmount}
          isCalculating={isCalculating}
          token={toToken}
          onTokenChange={(v) => {
            setToToken(v);
            calculateSwap(fromAmount, fromToken, v);
          }}
          tokenOptions={tokenOptions}
        />

        <PriceInfo
          fromToken={fromToken}
          toToken={toToken}
          priceMap={priceMap}
        />

        <Button
          type='primary'
          block
          size='large'
          className='mt-6 h-14 rounded-xl font-bold text-lg'
          disabled={isCalculating || !fromAmount}
          loading={isSubmitting}
          onClick={() => onSwap({ toToken, fromToken, toAmount, fromAmount })}
        >
          Swap
        </Button>
      </div>
    </Card>
  );
};

export default SwapForm;
