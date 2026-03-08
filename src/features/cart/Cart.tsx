import { clearCart } from '../../redux-toolkit/features/cartSlice';
import { useAppDispatch, useAppSelector } from '../../redux-toolkit/hooks';
import type { PizzaItem } from '../../types/PizzaItem';
import Button from '../../ui/Button';
import LinkButton from '../../ui/LinkButton';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';


function Cart() {
  const username = useAppSelector((state) => state.user.username);
  const carts = useAppSelector(state => state.carts);
  const dispatch = useAppDispatch();

  if (!carts.length) return <EmptyCart />;

  return (
    <div className="px-4 py-3">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className="mt-7 text-xl font-semibold">Your cart, {username}</h2>

      <ul className="mt-3 divide-y divide-stone-200 border-b">
        {carts.map((item:PizzaItem) => (
          <CartItem item={item} key={item.id} />
        ))}
      </ul>

      <div className="mt-6 space-x-2">
        <Button to="/order/new" type="primary">
          Order pizzas
        </Button>

        <Button type="secondary"  onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
