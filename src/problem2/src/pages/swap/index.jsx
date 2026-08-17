import useDocumentTitle from '@/hooks/useDocumentTitle';
import { useGetTokenPrices, useSwapTokenPrice } from '@/hooks/prices';
import { Spin } from 'antd';
import { useAntd } from '@/hooks/useAntd';
import SwapForm from './SwapForm';

function SwapPage() {
  useDocumentTitle('Swap token');
  const { message, modal } = useAntd();
  const { data, isLoading } = useGetTokenPrices();
  const { doSwap, isLoading: isSubmitting } = useSwapTokenPrice({
    onSuccess: () => {
      message.success('Swap successful!');
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const onSwap = (data) => {
    modal.confirm({
      title: 'Confirm Swap',
      content: 'Are you sure you want to swap?',
      onOk: () => {
        try {
          doSwap(data);
        } catch (error) {
          console.error(error);
        }
      },
    });
  };

  if (isLoading)
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <Spin />
      </div>
    );

  return (
    <div className='w-screen h-screen flex justify-center items-center'>
      <SwapForm prices={data} onSwap={onSwap} isSubmitting={isSubmitting} />
    </div>
  );
}

export default SwapPage;
