  /*
  - should getPriority be moved outside the component or memoized
  - blockchain is typed as any, which makes the function prone to runtime errors
  - balance.blockchain missing blockchain field
  - lhsPriority not defined
  - balances sort does not return 0 for equal priorities
  - useMemo no need prices in dependency
  - formattedBalances not used
  - mapping sortedBalances as FormattedWalletBalance is incorrect
  - do not use index as key
  */

interface WalletBalance {
  currency: string;
  amount: number;
}
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}

interface Props extends BoxProps {

}
const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  //should be moved outside the component or memoized, because it does not depend on component state or props
	const getPriority = (blockchain: any): number => { // blockchain is typed as any, which makes the function prone to runtime errors.
	  switch (blockchain) {
	    case 'Osmosis':
	      return 100
	    case 'Ethereum':
	      return 50
	    case 'Arbitrum':
	      return 30
	    case 'Zilliqa':
	      return 20
	    case 'Neo':
	      return 20
	    default:
	      return -99
	  }
	}

  const sortedBalances = useMemo(() => {
    return balances.filter((balance: WalletBalance) => {
		  const balancePriority = getPriority(balance.blockchain); // interface missing blockchain field
		  if (lhsPriority > -99) { // lhsPriority not defined, maybe it mean balancePriority
		     if (balance.amount <= 0) { // why check balance <=0?
		       return true;
		     }
		  }
		  return false
		}).sort((lhs: WalletBalance, rhs: WalletBalance) => {
			const leftPriority = getPriority(lhs.blockchain);  // getPriority call multi time
		  const rightPriority = getPriority(rhs.blockchain);
		  if (leftPriority > rightPriority) {
		    return -1;
		  } else if (rightPriority > leftPriority) {
		    return 1;
		  }
      // missing case leftPriority === rightPriority
    });
  }, [balances, prices]); // no need prices in dependency


  // this func not use anywhere
  const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
    return {
      ...balance,
      formatted: balance.amount.toFixed()
    }
  })
  

  const rows = sortedBalances.map((balance: FormattedWalletBalance, index: number) => { //sortedBalances is an array of WalletBalance, in this func each item as FormattedWalletBalance. This will lead to balance.formatted being undefined at runtime
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow 
        className={classes.row}
        key={index} // do not use index as key.
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    )
  })

  return (
    <div {...rest}>
      {rows}
    </div>
  )
}