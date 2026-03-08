import { useFetcher, useLoaderData } from 'react-router-dom';
import type { LoaderFunctionArgs } from "react-router-dom";


import {
    calcMinutesLeft,
    formatCurrency,
    formatDate,
} from '../../utils/helpers';
import { useEffect } from 'react';
import type { PizzaItem } from '../../types/PizzaItem';
import { getOrder } from '../../services/apiRestaurant';
import OrderItem from './OrderItem';

function PageOrder() {
    const order = useLoaderData();
    const fetcher = useFetcher();
    console.log(order, 'order');
        console.log(fetcher,'fetcher');

    useEffect(
        
        function () {
            if (!fetcher.data && fetcher.state === 'idle') fetcher.load('/menu');
        },
        [fetcher]
    );

    const {
        id,
        status,
        priority,
        priorityPrice,
        orderPrice,
        estimatedDelivery,
        cart,
    } = order;
    console.log(order,"order");
    



    const deliveryIn = calcMinutesLeft(estimatedDelivery);

    return (
        <div className="space-y-8 px-4 py-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-semibold">Order #{id} status</h2>

                <div className="space-x-2">
                    {priority && (
                        <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-red-50">
                            Priority
                        </span>
                    )}
                    <span className="rounded-full bg-green-500 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-green-50">
                        {status} order
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-200 px-6 py-5">
                <p className="font-medium">
                    {deliveryIn >= 0
                        ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
                        : 'Order should have arrived'}
                </p>
                <p className="text-xs text-stone-500">
                    (Estimated delivery: {formatDate(estimatedDelivery)})
                </p>
            </div>

            <ul className="dive-stone-200 divide-y border-b border-t">
                {cart.map((item: PizzaItem) => (
                    <OrderItem
                        item={item}
                        key={item.id}
                        isLoadingIngredients={fetcher.state === 'loading'}
                        ingredients={
                            fetcher?.data?.find((el: PizzaItem) => el.id === item.pizzaId)
                                ?.ingredients ?? []
                        }
                    />
                ))}
            </ul>

            <div className="space-y-2 bg-stone-200 px-6 py-5">
                <p className="text-sm font-medium text-stone-600">
                    Price pizza: {formatCurrency(orderPrice)}
                </p>
                {priority && (
                    <p className="text-sm font-medium text-stone-600">
                        Price priority: {formatCurrency(priorityPrice)}
                    </p>
                )}
                <p className="font-bold">
                    To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}
                </p>
            </div>

            {/* {!priority && <UpdateOrder order={order} />} */}
        </div>
    );
}


export async function orderLoader({ params }: LoaderFunctionArgs) {
    console.log(params,'params');
    
    const order = await getOrder(params.orderId as string);
    return order;
}

export default PageOrder;
