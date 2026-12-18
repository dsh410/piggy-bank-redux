import { useSelector, useDispatch } from "react-redux";
import { addCoins, spendCoins, breakBank, addTenCoins} from "./actions";

export default function App() {
  const coins = useSelector((state) => state.coins);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Piggy Bank: {coins} coins</h1>

      <button onClick={() => dispatch(addCoins(1))}>Add 1</button>
      <button onClick={() => dispatch(spendCoins(1))}>Spend 1</button>
      <button onClick={() => dispatch(addTenCoins())}>Add 10</button>
      <button onClick={() => dispatch(breakBank())}>break bank</button>
    </div>
  );
}