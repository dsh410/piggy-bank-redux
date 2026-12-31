// The label for this component's props
type CoinCounterProps = {
    coins: number;
    owner: string;
  };
  
  // A tiny component that shows who has how many coins
  export default function CoinCounter({ coins, owner }: CoinCounterProps) {
    return <p>{`${owner} has ${coins} coins`}</p>;
  }