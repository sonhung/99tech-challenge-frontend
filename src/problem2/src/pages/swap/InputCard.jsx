import React from 'react';
import { InputNumber, Select } from 'antd';

const InputCard = ({
  label,
  value,
  onChange,
  token,
  onTokenChange,
  tokenOptions,
  readOnly = false,
  isCalculating = false,
}) => {
  return (
    <div className='p-4 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-primary transition-all'>
      <label className='text-xs font-semibold text-gray-400 tracking-wider'>
        {label}
      </label>
      <div className='flex gap-2 mt-2 items-center'>
        {isCalculating ? (
          <div className='flex-1 text-primary italic h-9 flex items-center'>
            Calculating...
          </div>
        ) : (
          <InputNumber
            readOnly={readOnly}
            value={value}
            onChange={onChange}
            className='flex-1 border-none !bg-gray-50  text-lg font-bold !shadow-none p-0 '
            placeholder='0.0'
            controls={false}
          />
        )}
        <Select
          showSearch
          value={token}
          onChange={onTokenChange}
          options={tokenOptions}
          className='w-[140px]'
          variant='filled'
        />
      </div>
    </div>
  );
};

export default InputCard;
