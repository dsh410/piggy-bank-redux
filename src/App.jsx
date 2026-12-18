import { useSelector, useDispatch } from "react-redux";

export default function App() {
  // Peek inside the bank: read the coins
  const coins = useSelector((state) => state.coins);

  // Get the "hand over a note" function
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Piggy Bank: {coins} coins</h1>

      <button onClick={() => dispatch({ type: "ADD_COINS", amount: 1 })}>
        Add 1
      </button>

      <button onClick={() => dispatch({ type: "ADD_TEN_COINS"})}>
        Add 10
      </button>

      <button onClick={() => dispatch({ type: "SPEND_COINS", amount: 1 })}>
        Spend 1
      </button>

      <button onClick={() => dispatch({ type: "BREAK_BANK", })}>
        Break Bank
      </button>
    </div>
  );
}