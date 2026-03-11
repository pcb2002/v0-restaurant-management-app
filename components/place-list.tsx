"use client";

import { Place } from "@/api/endpoint";
import { PlaceCard } from "./place-card";
import { Utensils } from "lucide-react";

interface PlaceListProps {
  places: Place[];
  onEdit: (place: Place) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export function PlaceList({
  places,
  onEdit,
  onDelete,
  isLoading,
}: PlaceListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-[220px] rounded-xl bg-muted/50 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (places.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Utensils className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">
          등록된 맛집이 없습니다
        </h3>
        <p className="text-sm text-muted-foreground">
          새로운 맛집을 등록해보세요!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {places.map((place) => (
        <PlaceCard
          key={place.id}
          place={place}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
