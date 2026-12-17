import { useDispatch, useSelector } from "react-redux";
import RestaurantMenu from "./RestaurantMenu";
import { clearItem } from "../redux/cartSlice";

const Cart = () => {
  const dispatch =useDispatch();
  const cartItems = useSelector((store) => store.cart.items);
  const handleClearItems=()=>{
    dispatch(clearItem());
  }
  const totalAmount = cartItems.reduce(
  (total, item) => total + item.price * (item.quantity || 1),
  0
);

  return (
    <div className=" text-center m-10 p-10">
      <h1 className="text-2xl font-bold mb-6">Cart</h1>
      <button className="text-xl font-normal text-black-800 mb-5 bg-blue-500 rounded-md"
      onClick={handleClearItems}
      >Clear Items</button>
      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        <div className="flex flex-col items-center gap-3">
          {cartItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex justify-between items-center w-96 p-4 border rounded-lg shadow-md bg-gray-50"
            >
              <h3 className="font-semibold">{item.name}</h3>
              <p>₹{item.price}</p>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-xl font-bold">
    Total Amount: ₹{totalAmount}
  </h2>
    </div>
  );
};
export default Cart;
