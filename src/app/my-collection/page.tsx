
"use client";

import { useState } from "react";
import { ThumbsUp, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import MyLikesPage from "@/app/my-likes/page";
import FavoritesPage from "@/app/favorites/page";

export default function MyCollectionPage() {
  const [activeTab, setActiveTab] = useState<"likes" | "favorites">("likes");

  return (
    <div className="flex-1 w-full flex flex-col gap-4 p-4">
      <div className="w-full max-w-7xl mx-auto px-4 space-y-4">
        <h1 className="text-2xl font-semibold text-primary">
          My Collection
        </h1>

        <p className="text-sm text-muted-foreground">
          Explore your liked and bookmarked captions in one place.
        </p>

        <div className="flex items-center border-b border-border">
          <button
            type="button"
            aria-pressed={activeTab === "likes"}
            onClick={() => setActiveTab("likes")}
            className={cn(
              "flex items-center gap-2 px-5 py-3 text-sm font-medium",
              "border-b-2 transition-colors",
              activeTab === "likes"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-primary"
            )}
          >
            <ThumbsUp className="w-4 h-4" />
            My Likes
          </button>

          <button
            type="button"
            aria-pressed={activeTab === "favorites"}
            onClick={() => setActiveTab("favorites")}
            className={cn(
              "flex items-center gap-2 px-5 py-3 text-sm font-medium",
              "border-b-2 transition-colors",
              activeTab === "favorites"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-primary"
            )}
          >
            <Bookmark className="w-4 h-4" />
            Favorites
          </button>
        </div>
      </div>

      {activeTab === "likes" ? (
        <MyLikesPage />
      ) : (
        <FavoritesPage />
      )}
    </div>
  );
}
