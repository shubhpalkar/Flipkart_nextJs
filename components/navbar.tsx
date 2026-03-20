"use client";

import Link from "next/link";
import {
    ShoppingCartIcon,
    Bars3Icon,
    XMarkIcon,
} from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/card-store";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { signIn, signOut, useSession } from "next-auth/react";


export const Navbar = () => {
    const { data: session } = useSession();

    const [mobileOpen, setMobileOpen] = useState<boolean>(false);
    const { items, clearCart } = useCartStore();
    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const onClearCart = () => {
        clearCart();
        signOut();
    };


    return (
        <nav className="sticky top-0 z-50 bg-white shadow">
            <div className="container mx-auto flex items-center justify-between px-4 py-4">
                <Link href="/" className="hover:text-blue-600 text-yellow-300 font-bold text-2xl">
                    Flipkart
                </Link>
                <div className="hidden md:flex space-x-6">
                    <Link href="/">Home</Link>
                    <Link href="/products" className="hover:text-blue-600">
                        Products
                    </Link>
                    <Link href="/checkout" className="hover:text-blue-600">
                        Checkout
                    </Link>
                </div>
                <div className="flex items-center space-x-4">
                    <Link href="/checkout" className="relative">
                        <ShoppingCartIcon className="h-6 w-6" />
                        {cartCount > 0  && (
                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                                {session ?cartCount : 0}
                            </span>
                        )}
                    </Link>
                    <Button
                        variant="ghost"
                        className="md:hidden"
                        onClick={() => setMobileOpen((prev) => !prev)}
                    >
                        {mobileOpen ? (
                            <XMarkIcon className="h-6 w-6" />
                        ) : (
                            <Bars3Icon className="h-6 w-6" />
                        )}
                    </Button>

                    {session ? (
                        <button onClick={() => onClearCart()}>Logout</button>
                    ) : (
                        <button onClick={() => signIn()}>Login</button>
                    )}

                </div>
            </div>
            {mobileOpen && (
                <nav className="md:hidden bg-white shadow-md">
                    <ul className="flex flex-col p-4 space-y-2">
                        <li>
                            <Link href="/" className="block hover:text-blue-600">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/products" className="block hover:text-blue-600">
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link href="/checkout" className="block hover:text-blue-600">
                                Checkout
                            </Link>
                        </li>
                    </ul>
                </nav>
            )}
        </nav>
    );
};