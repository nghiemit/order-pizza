import React from 'react'
import { getMenu } from '../../services/apiRestaurant'
import { useLoaderData } from 'react-router-dom'
import { MenuItem } from './MenuItem';
import type { PizzaItem } from '../../types/PizzaItem';

export const Menu = () => {
    const menu = useLoaderData();
    return (
        <ul className="divide-y divide-stone-200 px-2">
            {
                menu.map((item: PizzaItem) => <MenuItem key={item.id} item={item} />)
            }
        </ul>
    )
}

export async function loader() {
    const menu = await getMenu();
    console.log(menu, 'menu');

    return menu
}