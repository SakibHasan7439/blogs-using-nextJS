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
import { logout } from "@/service/logout"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "News", href: "/news" },
  { label: "Premium", href: "/premium" },
]

const accountOptions = [
  { label: "Profile", href: "/profile", icon: UserIcon },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
  { label: "Settings", href: "/settings", icon: SettingsIcon },
];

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
  console.log("user", user);
    console.log("user success",user?.success);
    const router = useRouter();

  const handleUserMenuAction = async(action: string) => {
    if(action === "logout"){
        await logout();
        toast.success("User logout successfully");
        router.push("/login");
    }
  }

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
        {
            user?.success ?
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
                <DropdownMenuItem
                 variant="destructive"
                 onClick={async() => {
                    await handleUserMenuAction("logout")
                 }}
                 >
                <LogOutIcon className="mr-2 size-4" />
                Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        : 
        <Link href={"/login"}>
            <Button variant={'outline'} className="cursor-pointer">Login</Button>
        </Link>
        }
      </div>
    </header>
  )
}
