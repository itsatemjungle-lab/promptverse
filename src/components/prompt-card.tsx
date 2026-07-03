import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Copy, Heart, Eye, Bookmark } from "lucide-react";
import { Prompt } from "@/lib/mock-data";

export function PromptCard({ prompt }: { prompt: Prompt }) {
  return (
    <Card className="glass-card flex flex-col h-full overflow-hidden transition-all hover:border-primary/40 group bg-card/40 border-white/5 rounded-xl">
      <CardHeader className="p-5 pb-3 flex flex-row items-start justify-between relative">
        <div className="space-y-2 pr-6">
          <Badge variant="secondary" className="bg-primary/15 text-primary hover:bg-primary/25 border-transparent font-medium text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
            {prompt.tool}
          </Badge>
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors text-foreground">{prompt.title}</h3>
        </div>
        <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-white/5 shrink-0 rounded-full">
          <Bookmark className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-5 pt-0 flex-1 flex flex-col gap-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{prompt.description}</p>
        
        <div className="flex flex-wrap gap-1.5 mt-auto">
          <Badge variant="outline" className="bg-white/5 border-white/10 text-muted-foreground text-[10px] font-normal hover:bg-white/10 rounded-full px-2">
            {prompt.category}
          </Badge>
          {prompt.tags.slice(0, 2).map(tag => (
            <Badge key={tag} variant="outline" className="bg-white/5 border-white/10 text-muted-foreground text-[10px] font-normal hover:bg-white/10 rounded-full px-2 capitalize">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-4 flex items-center justify-between border-t border-white/5 bg-black/20 mt-auto">
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6 border border-white/10">
            <AvatarImage src={prompt.author.avatar_url} />
            <AvatarFallback className="text-[8px] bg-primary/20 text-primary">{prompt.author.username.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground truncate max-w-[80px]">@{prompt.author.username}</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5 hover:text-foreground cursor-pointer transition-colors">
            <Eye className="h-3.5 w-3.5" />
            <span>{(prompt.views_count / 1000).toFixed(1)}k</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors">
            <Copy className="h-3.5 w-3.5" />
            <span>{prompt.copies_count}</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
