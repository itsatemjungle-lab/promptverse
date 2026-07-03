import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/50 bg-background/50 py-8 md:py-12 mt-12">
      <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div className="flex flex-col gap-2 max-w-xs">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-bold">Prompt Vault</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            The premium AI video prompt library. Discover, copy, and share the best prompts for cinematic video generation.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground">Explore</h4>
            <Link href="/explore" className="text-muted-foreground hover:text-primary transition-colors">All Prompts</Link>
            <Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors">Categories</Link>
            <Link href="/templates" className="text-muted-foreground hover:text-primary transition-colors">Templates</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground">Tools</h4>
            <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Runway</span>
            <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Midjourney</span>
            <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Pika</span>
            <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Veo</span>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Terms</span>
            <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Privacy</span>
          </div>
        </div>
      </div>
      <div className="container px-4 md:px-6 mx-auto mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Prompt Vault. All rights reserved.
      </div>
    </footer>
  );
}
