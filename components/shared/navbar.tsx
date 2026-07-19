"use client"

import Link from "next/link"
import { ChevronDownIcon, HexagonIcon, LayoutDashboardIcon, LogOutIcon, SettingsIcon, UserIcon } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

const accountOptions = [
  { label: "Profile", href: "/profile", icon: UserIcon },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
  { label: "Settings", href: "/settings", icon: SettingsIcon },
]

/**
 * 
 * {
    "success": true,
    "statusCode": 200,
    "message": "User profile fetched successfully",
    "data": {
        "profile": {
            "id": "b5cb07cd-ad97-42db-a127-b2b899ab698d",
            "name": "sajjad hossain",
            "email": "sajjad@gmail.com",
            "activeStatus": "ACTIVE",
            "role": "ADMIN",
            "createdAt": "2026-07-01T11:47:02.652Z",
            "updatedAt": "2026-07-01T11:47:02.652Z",
            "profile": {
                "id": "01KWER21DX0NGHGZAJNDCK03N4",
                "userId": "b5cb07cd-ad97-42db-a127-b2b899ab698d",
                "profilePhoto": "https://ibb.co.com/6MCNHJJ",
                "bio": null,
                "createdAt": "2026-07-01T11:47:02.652Z",
                "updatedAt": "2026-07-01T11:47:02.652Z"
            }
        }
    }
 */

type IUser = {
    success: boolean,
    message: string,
    data: {
        profile: {
        id: string;
        name: string;
        email: string;
        activeStatus: string;
        role: string;
        createdAt: string;
        updatedAt: string;
        profile: {
            id: string;
            userId: string;
            profilePhoto: string;
            bio: string | null;
            createdAt: string;
            updatedAt: string;
        };
      };
    }
}

type NavbarProps = {
    user: IUser
}

export function Navbar({user}: NavbarProps) {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <HexagonIcon className="size-6 text-primary" aria-hidden="true" />
          <span className="text-lg">Acme</span>
        </Link>

        {/* Nav links */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink asChild>
                    <Link href={link.href}>{link.label}</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Account dropdown */}
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                <UserIcon data-icon="inline-start" />
                <ChevronDownIcon className="ml-2 size-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium">{user?.data?.profile?.name}</p>
                        <p className="text-sm font-medium">{user?.data?.profile?.email}</p>
                    </div>
                </DropdownMenuLabel>
                {accountOptions.map((option) => (
                    <DropdownMenuItem key={option.href} asChild>
                    <Link href={option.href}>
                        <option.icon className="mr-2 size-4" />
                        {option.label}
                    </Link>
                    </DropdownMenuItem>
                ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                <LogOutIcon className="mr-2 size-4" />
                Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
