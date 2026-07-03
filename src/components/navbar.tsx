import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center px-4 md:px-6 mx-auto">
        <Link href="/" className="flex items-center gap-2 mr-8">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="font-bold text-lg tracking-tight">Prompt Vault</span>
        </Link>
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="text-foreground transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/explore" className="text-muted-foreground transition-colors hover:text-foreground">
            Explore Prompts
          </Link>
          <Link href="/categories" className="text-muted-foreground transition-colors hover:text-foreground">
            Categories
          </Link>
          <Link href="/collections" className="text-muted-foreground transition-colors hover:text-foreground">
            Collections
          </Link>
          <Link href="/templates" className="text-muted-foreground transition-colors hover:text-foreground">
            Templates
          </Link>
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <Link href="/login" className={`${buttonVariants({ variant: "ghost", size: "sm" })} hidden sm:inline-flex text-muted-foreground hover:text-foreground`}>
            Sign In
          </Link>
          <Link href="/add" className={`${buttonVariants({ size: "sm" })} bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-md px-6`}>
            + Add Prompt
          </Link>
        </div>
      </div>
    </nav>
  );
}
