"use client";

import { useState, useCallback } from "react";
import useSWR from "swr";
import {
  Place,
  PlaceInput,
  getPlaces,
  createPlace,
  updatePlace,
  deletePlace,
} from "@/api/endpoint";
import { PlaceList } from "@/components/place-list";
import { PlaceForm } from "@/components/place-form";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, Utensils, ArrowUpDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export default function PlacesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sortBy, setSortBy] = useState<"name" | "rating-desc" | "rating-asc">("name");

  const {
    data: places,
    error,
    isLoading,
    mutate,
  } = useSWR("places", getPlaces);

  const sortedPlaces = places
    ? [...places].sort((a, b) => {
        switch (sortBy) {
          case "name":
            return a.name.localeCompare(b.name, "ko");
          case "rating-desc":
            return b.rating - a.rating;
          case "rating-asc":
            return a.rating - b.rating;
          default:
            return 0;
        }
      })
    : [];

  const handleOpenForm = useCallback((place?: Place) => {
    setEditingPlace(place || null);
    setIsFormOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingPlace(null);
  }, []);

  const handleSubmit = useCallback(
    async (placeData: PlaceInput) => {
      setIsSubmitting(true);
      try {
        if (editingPlace) {
          await updatePlace(editingPlace.id, placeData);
          toast.success("맛집이 수정되었습니다.");
        } else {
          await createPlace(placeData);
          toast.success("새 맛집이 등록되었습니다.");
        }
        await mutate();
        handleCloseForm();
      } catch (err) {
        toast.error(
          editingPlace ? "수정에 실패했습니다." : "등록에 실패했습니다."
        );
        console.error(err);
      } finally {
        setIsSubmitting(false);
      }
    },
    [editingPlace, mutate, handleCloseForm]
  );

  const handleDeleteConfirm = useCallback(async () => {
    if (!deletingId) return;
    try {
      await deletePlace(deletingId);
      toast.success("맛집이 삭제되었습니다.");
      await mutate();
    } catch (err) {
      toast.error("삭제에 실패했습니다.");
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  }, [deletingId, mutate]);

  return (
    <main className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Utensils className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">맛집 관리</h1>
              <p className="text-sm text-muted-foreground">
                나만의 맛집 리스트를 관리하세요
              </p>
            </div>
          </div>
          <Button
            onClick={() => handleOpenForm()}
            className="gap-2 shadow-sm"
            size="lg"
          >
            <Plus className="h-5 w-5" />
            맛집 등록
          </Button>
        </header>

        {/* Stats and Sort */}
        {places && places.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>
                전체{" "}
                <strong className="text-foreground">{places.length}</strong>개
              </span>
              <span>
                평균 평점{" "}
                <strong className="text-foreground">
                  {(
                    places.reduce((sum, p) => sum + p.rating, 0) / places.length
                  ).toFixed(1)}
                </strong>
                점
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
              <Select value={sortBy} onValueChange={(value) => setSortBy(value as typeof sortBy)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="정렬" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">이름순</SelectItem>
                  <SelectItem value="rating-desc">별점 높은순</SelectItem>
                  <SelectItem value="rating-asc">별점 낮은순</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-destructive text-sm mb-6">
            데이터를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.
          </div>
        )}

        {/* Place List */}
        <PlaceList
          places={sortedPlaces}
          onEdit={handleOpenForm}
          onDelete={setDeletingId}
          isLoading={isLoading}
        />

        {/* Form Dialog */}
        <PlaceForm
          open={isFormOpen}
          onOpenChange={handleCloseForm}
          onSubmit={handleSubmit}
          editingPlace={editingPlace}
          isLoading={isSubmitting}
        />

        {/* Delete Confirmation Dialog */}
        <AlertDialog
          open={!!deletingId}
          onOpenChange={() => setDeletingId(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>맛집을 삭제하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                이 작업은 되돌릴 수 없습니다. 해당 맛집 정보가 영구적으로
                삭제됩니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>취소</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                삭제
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </main>
  );
}
