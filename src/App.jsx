import { useSelector, useDispatch } from "react-redux";
import { addWish, clearWishList } from "./actions";
import PiggyBank from "./components/PiggyBank";

export default function App() {
  // The wish list still uses hooks, so you can compare both ways
  const wishes = useSelector((state) => state.wishList.items);
  const dispatch = useDispatch();

  return (
    <div>
      {/* The piggy bank now uses connect */}
      <PiggyBank />

      <h2>Wish List</h2>

      <button onClick={() => dispatch(addWish("Bike"))}>Wish for a bike</button>
      <button onClick={() => dispatch(addWish("Video game"))}>Wish for a video game</button>
      <button onClick={() => dispatch(clearWishList())}>Clear wish list</button>

      <ul>
        {wishes.map((wish, index) => (
          <li key={index}>{wish}</li>
        ))}
      </ul>
    </div>
  );
}