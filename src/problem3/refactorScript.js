import React, { useMemo } from 'react';

// define blockchain type strictly
type Blockchain =
  | 'Osmosis'
  | 'Ethereum'
  | 'Arbitrum'
  | 'Zilliqa'
  | 'Neo';

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}

interface Props extends BoxProps {}

// strictly typed priority map
const BLOCKCHAIN_PRIORITIES: Record<Blockchain, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
};

// simple getter
const getPriority = (blockchain: Blockchain): number => {
  return BLOCKCHAIN_PRIORITIES[blockchain] ?? -99;
};

const WalletPage: React.FC<Props> = ({ children, ...rest }) => {
  const balances: WalletBalance[] = useWalletBalances();
  const prices = usePrices();

  // filter + sort balances.
  const sortedBalances = useMemo(() => {
    return balances
      .map(balance => ({
        balance,
        priority: getPriority(balance.blockchain),
      }))
      .filter(
        item =>
          item.priority > -99 &&
          item.balance.amount > 0
      )
      .sort((a, b) => b.priority - a.priority)
      .map(item => item.balance);
  }, [balances]);

  // render rows: stable key, safe price fallback
  const rows = useMemo(() => {
    return sortedBalances.map(balance => {
      const usdValue =
        (prices[balance.currency] ?? 0) *
        balance.amount;

      return (
        <WalletRow
          key={`${balance.blockchain}-${balance.currency}`}
          className={classes.row}
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={balance.amount.toFixed(2)}
        />
      );
    });
  }, [sortedBalances, prices]);

  return <div {...rest}>{rows}</div>;
};

export default WalletPage;