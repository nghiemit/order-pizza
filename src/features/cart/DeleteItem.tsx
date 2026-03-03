import Button from '../../ui/Button';
import { useAppDispatch } from '../../redux-toolkit/hooks';
import { removeCartItem } from '../../redux-toolkit/features/cartSlice';

function DeleteItem({ pizzaId }: { pizzaId: number }) {
    const dispatch = useAppDispatch();
    const handleRemoveCartItem = () => {
        dispatch(removeCartItem(pizzaId))
    }
    return (
        <Button type="small" onClick={handleRemoveCartItem}>
            Delete
        </Button>
    );
}

export default DeleteItem;
