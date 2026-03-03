import { Link } from 'react-router-dom';
// import { formatCurrency } from '../../utils/helpers';
import { useAppSelector } from '../../redux-toolkit/hooks';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
    const carts = useAppSelector((state) => state.carts);
    const totalCartPrice = carts.reduce((acc, item) => {
        acc = acc + item.quantity * item.unitPrice
        return acc;
    }, 0)
    if (!carts.length) return null;

    return (
        <div className="flex items-center justify-between bg-stone-800 px-4 py-4 text-sm uppercase text-stone-200 sm:px-6 md:text-base">
            <p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
                <span>{carts.length} pizzas</span>
                <span>{formatCurrency(totalCartPrice)}</span>
            </p>
            <Link to="/cart">Open cart &rarr;</Link>
        </div>
    );
}

export default CartOverview;
