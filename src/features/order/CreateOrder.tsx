import { useState } from 'react';
import { Form, useActionData, useNavigate, useNavigation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux-toolkit/hooks';
import Button from '../../ui/Button';
// import { updateAdress } from '../../redux-toolkit/features/userSlice';
import { formatCurrency } from '../../utils/helpers';
import EmptyCart from '../cart/EmptyCart';
import { getAddress } from '../../services/apiGeocoding';
import { updateAdress } from '../../redux-toolkit/features/userSlice';
import type { OrderPayload } from '../../types/order';
import { createOrder } from '../../services/apiRestaurant';
import { clearCart } from '../../redux-toolkit/features/cartSlice';
// import { getAddress } from '../../services/apiGeocoding';
// import { createOrder } from '../../services/apiRestaurant';
// import type { OrderPayload } from '../../types/order';


// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str: string) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

function CreateOrder() {
  const navigate = useNavigate();
  const username = useAppSelector((state) => state.user.username);
  const address = useAppSelector((state) => state.user.address);
  const status = useAppSelector((state) => state.user.status);
  const error = useAppSelector((state) => state.user.error);
  const position = useAppSelector((state) => state.user.position);
  const [withPriority, setWithPriority] = useState<boolean>(false);
  const [phone, setPhone] = useState("");
  const [latitudeLongitude, setLatitudeLongitude] = useState("");




  const isLoadingAddress = address === 'loading';

  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const formErrors = useActionData();
  const dispatch = useAppDispatch();

  const carts = useAppSelector(state => state.carts);
  const totalCartPrice = carts.reduce((acc, item) => {
    acc = acc + item.quantity * item.unitPrice
    return acc
  }, 0)
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  const handleGetAddress = () => {
    navigator.geolocation.getCurrentPosition(
      async (position: GeolocationPosition) => {
        const { latitude, longitude } = position.coords;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);
        setLatitudeLongitude(`${latitude},${longitude}`)
        const res = await getAddress(latitude, longitude);
        console.log(res, "nghiem");
        const { city, locality, countryName } = res;
        dispatch(updateAdress(`${locality},${city},${countryName}`))

      },
      (error: GeolocationPositionError) => {
        console.error(error.message);
      }
    );
  }
  const handleSubmit = async () => {
    const order: OrderPayload = {
      address,
      cart: carts.map(i => {
        return {
          ...i,
          pizzaId: i.id
        }
      }),
      customer: username,
      phone,
      priority: withPriority,
      position: latitudeLongitude
    }
    const res = await createOrder(order)
    console.log(res, 'resres');
    dispatch(clearCart())
    navigate(`/order/${res.id}`)

  }

  if (!carts.length) return <EmptyCart />

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">Ready to order? Let's go!</h2>
      <Form method="POST">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name</label>
          <input
            className="input grow"
            type="text"
            name="customer"
            defaultValue={username}
            required
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input className="input w-full" type="tel" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            {formErrors?.phone && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {formErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input
              className="input w-full"
              type="text"
              name="address"
              disabled={isLoadingAddress}
              defaultValue={address}
              required
            />
            {status === 'error' && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>


          <span className="absolute right-[3px] top-[3px] z-50 md:right-[5px] md:top-[5px]">
            <Button
              disabled={isLoadingAddress}
              type="small"
              onClick={handleGetAddress}
            >
              Get position
            </Button>
          </span>

        </div>

        <div className="mb-12 flex items-center gap-5">
          <input
            className="h-6 w-6 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            checked={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" className="font-medium">
            Want to yo give your order priority?
          </label>
        </div>

        <div>

          <input type="hidden" name="cart" value={JSON.stringify(carts)} />
          <input
            type="hidden"
            name="position"
            value={
              position && position.longitude && position.latitude
                ? `${position.latitude},${position.longitude}`
                : ''
            }
          />

          <Button disabled={isSubmitting || isLoadingAddress} type="primary" onClick={handleSubmit}>
            {isSubmitting
              ? 'Placing order....'
              : `Order now from ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}


export default CreateOrder;
