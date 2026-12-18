import { useSelector, useDispatch } from "react-redux";
import { addCoins, spendCoins, breakBank, addTenCoins, addWish, clearWishList } from "./actions";

export default function App() {
  // The coins now live inside the "bank" drawer
  const coins = useSelector((state) => state.bank.coins);

  // The wishes live inside the "wishList" drawer
  const wishes = useSelector((state) => state.wishList.items);

  const dispatch = useDispatch();

  return (
    <div>
      <h1>Piggy Bank: {coins} coins</h1>

      <button onClick={() => dispatch(addCoins(1))}>Add 1</button>
      <button onClick={() => dispatch(spendCoins(1))}>Spend 1</button>
      <button onClick={() => dispatch(addTenCoins())}>Add 10</button>
      <button onClick={() => dispatch(breakBank())}>Break bank</button>

      <h2>Wish List</h2>

      <button onClick={() => dispatch(addWish("Bike"))}>Wish for a bike</button>
      <button onClick={() => dispatch(addWish("Video game"))}>Wish for a video game</button>
      <button onClick={() => dispatch(clearWishList())}>clear wish list</button>

      <ul>
        {wishes.map((wish, index) => (
          <li key={index}>{wish}</li>
        ))}
      </ul>
    </div>
  );
}