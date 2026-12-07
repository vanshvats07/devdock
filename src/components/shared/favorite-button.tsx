"use client";

import { Star } from "lucide-react";
import { getToolById } from "@/lib/tools/registry";
import { useToolPreferences } from "@/hooks/use-tool-preferences";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  toolId: string;
  showLabel?: boolean;
  className?: string;
}

export function FavoriteButton({
  toolId,
  showLabel = false,
  className,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useToolPreferences();
  const { toast } = useToast();
  const favorited = isFavorite(toolId);
  const tool = getToolById(toolId);

  const handleToggle = () => {
    const nowFavorited = toggleFavorite(toolId);
    toast({
      title: nowFavorited
        ? `Added ${tool?.shortName ?? "tool"} to favorites`
        : `Removed ${tool?.shortName ?? "tool"} from favorites`,
      variant: "default",
    });
  };

  return (
    <Button
      type="button"
      variant={favorited ? "secondary" : "ghost"}
      size={showLabel ? "sm" : "icon-sm"}
      onClick={handleToggle}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={favorited}
      title={favorited ? "Remove from favorites" : "Add to favorites"}
      className={cn(className)}
    >
      <Star
        className={cn(
          "h-3.5 w-3.5 transition-colors",
          favorited
            ? "fill-amber-400 text-amber-500"
            : "text-muted-foreground",
        )}
        aria-hidden="true"
      />
      {showLabel ? <span>{favorited ? "Favorited" : "Favorite"}</span> : null}
    </Button>
  );
}
