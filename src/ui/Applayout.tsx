import React from 'react'
import Header from './Header'
import { Outlet, useNavigate, useNavigation } from 'react-router-dom'
import { Loader } from './Loader'
import CartOverview from '../features/cart/CartOverView'

export const Applayout = () => {
    const navigation = useNavigation();
    console.log(navigation, "navigate");
    const isLoading = navigation.state === "loading"
    console.log(navigation.state,'navigation.state ');
    
    return (
        <div className='grid h-screen grid-rows-[auto_1fr_auto]'>
            {
                isLoading && <Loader />
            }
            <Header />
            <div className="overflow-scroll">
                <main className="mx-auto max-w-3xl">
                    <Outlet />
                </main>
            </div>
            <CartOverview />
        </div>
    )
}
