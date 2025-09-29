import { Button } from "@/components/ui/button"
import { Menu, Phone, User, ShoppingCart } from "lucide-react"

export function Header() {
  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b border-border/40">
      <div className="container flex h-16 max-w-screen-xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">F</span>
            </div>
            <span className="font-bold text-xl">Free</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Freebox
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Téléphones & Forfaits
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Boutiques
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Bons Plans
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Assistance
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
            <Phone className="h-4 w-4" />
            Terre verte éligible
          </Button>
          <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
            <User className="h-4 w-4" />
            Carte prépayée
          </Button>
          <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            Espace Abonné
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
