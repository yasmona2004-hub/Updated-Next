
'use client'
import React, { useContext } from 'react'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"
import Link from 'next/link'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { HeartIcon, Loader, ShoppingCartIcon, User2Icon } from 'lucide-react';
import { Badge } from "@/components/ui/badge"
import { CartContext } from '../addToCart/cartContext/cartContext';
import { wishListContext } from '../addToWishList/context/wishListContext'
import { signOut, useSession } from 'next-auth/react'

export default function Navbar() {
  const { cartData, isLoading } = useContext(CartContext)
  const { wishListData, isLoadingWish } = useContext(wishListContext)
  const session = useSession()

  return (
    <nav className='bg-muted shadow font-semibold py-3 sticky top-0 z-50'>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-2">
          
          
          <h1 className='font-bold text-lg shrink-0'>
            <Link href={'/'} className="flex items-center gap-1">
              <span className='bg-black text-white py-1 px-2 font-bold rounded-lg'>S</span> 
              <span className="text-sm sm:text-lg">ShopMart</span>
            </Link>
          </h1>

          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList className="gap-4">
                <Link href="/products" className="hover:text-primary text-sm">Products</Link>
                <Link href="/brands" className="hover:text-primary text-sm">Brands</Link>
                <Link href="/categories" className="hover:text-primary text-sm">Categories</Link>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none"><User2Icon size={22}/></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {session.status === 'authenticated' ? (
                  <>
                    <Link href={'/profile'}><DropdownMenuItem>Profile</DropdownMenuItem></Link>
                    <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/' })}>Logout</DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <Link href={'/login'}><DropdownMenuItem>Login</DropdownMenuItem></Link>
                    <Link href={'/register'}><DropdownMenuItem>Register</DropdownMenuItem></Link>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {session.status === 'authenticated' && (
              <div className='flex gap-4'>
                <Link href={'/cart'} className="relative">
                  <ShoppingCartIcon size={22} />
                  <Badge className="h-4 min-w-4 p-1 absolute -top-2 -right-2 text-[10px] flex items-center justify-center">
                    {isLoading ? <Loader className='animate-spin w-2 h-2'/> : cartData?.numOfCartItems}
                  </Badge>
                </Link>
                <Link href={'/wish-list'} className="relative">
                  <HeartIcon size={22} />
                  <Badge className="h-4 min-w-4 p-1 absolute -top-2 -right-2 text-[10px] flex items-center justify-center">
                    {isLoadingWish ? <Loader className='animate-spin w-2 h-2'/> : wishListData?.count}
                  </Badge>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="md:hidden mt-3 pt-2 border-t flex justify-center gap-6 text-xs text-gray-600">
          <Link href="/products">Products</Link>
          <Link href="/brands">Brands</Link>
          <Link href="/categories">Categories</Link>
        </div>
      </div>
    </nav>
  )
}