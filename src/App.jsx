import PiggyBank from './components/PiggyBank';
import WishList from './components/WishList';

export default function App() {
  return (
    <div>
      {/* Both of these now use connect */}
      <PiggyBank />
      <WishList />
    </div>
  );
}
