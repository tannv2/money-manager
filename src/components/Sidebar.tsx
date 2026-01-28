import Link from "next/link"
import { LayoutDashboard, Wallet, CreditCard, PieChart, Settings, Menu, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { signOut } from "@/app/auth/actions"

export function Sidebar() {
  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Transactions", href: "/transactions", icon: CreditCard },
    { name: "Budget", href: "/budget", icon: Wallet },
    { name: "Reports", href: "/reports", icon: PieChart },
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white w-64 hidden md:flex">
      <div className="p-6">
        <h1 className="text-2xl font-bold">MoneyManager</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <link.icon className="w-5 h-5" />
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800 space-y-4">
        <form action={signOut}>
          <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-slate-800">
            <LogOut className="w-5 h-5 mr-2" />
            Log Out
          </Button>
        </form>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
            User
          </div>
          <div>
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-slate-400">Pro Member</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 bg-slate-900 text-white border-r-slate-800 w-64">
        <div className="flex flex-col h-full">
          <div className="p-6">
            <h1 className="text-2xl font-bold">MoneyManager</h1>
          </div>
          <nav className="flex-1 px-4 space-y-2">
            {[
              { name: "Dashboard", href: "/", icon: LayoutDashboard },
              { name: "Transactions", href: "/transactions", icon: CreditCard },
              { name: "Budget", href: "/budget", icon: Wallet },
              { name: "Reports", href: "/reports", icon: PieChart },
              { name: "Settings", href: "/settings", icon: Settings },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <link.icon className="w-5 h-5" />
                <span>{link.name}</span>
              </Link>
            ))}
            <form action={signOut} className="mt-4">
              <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-slate-800">
                <LogOut className="w-5 h-5 mr-3" />
                Log Out
              </Button>
            </form>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  )
}
