import CoinCounter from './CoinCounter';

// Uses CoinCounter, so TypeScript can check the props we pass in
export default function CoinDemo() {
   return <CoinCounter coins={5} owner="Demetri" />;
}