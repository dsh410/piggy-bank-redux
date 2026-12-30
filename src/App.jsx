import PiggyBank from './components/PiggyBank';
import WishList from './components/WishList';

export default function App() {
  return (
    <main className="page">
      {/* A plain link back to the portfolio site. It does not use Redux. */}
      <a className="back-link" href="https://demetriselmer.com/projects/">
        Back to portfolio
      </a>
      {/* Both of these now use connect */}
      <PiggyBank />
      <WishList />
    </main>
  );
}
