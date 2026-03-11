"use client";

import { useState, useEffect } from "react";
import { Place, PlaceInput } from "@/api/endpoint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Star, ImageIcon } from "lucide-react";

interface PlaceFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (place: PlaceInput) => void;
  editingPlace?: Place | null;
  isLoading?: boolean;
}

const initialFormData: PlaceInput = {
  name: "",
  address: "",
  call: "",
  category: "",
  rating: 5,
  image: "",
};

export function PlaceForm({
  open,
  onOpenChange,
  onSubmit,
  editingPlace,
  isLoading,
}: PlaceFormProps) {
  const [formData, setFormData] = useState<PlaceInput>(initialFormData);

  useEffect(() => {
    if (editingPlace) {
      setFormData({
        name: editingPlace.name,
        address: editingPlace.address,
        call: editingPlace.call,
        category: editingPlace.category,
        rating: editingPlace.rating,
        image: editingPlace.image || "",
      });
    } else {
      setFormData(initialFormData);
    }
  }, [editingPlace, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof PlaceInput, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {editingPlace ? "맛집 수정" : "새 맛집 등록"}
          </DialogTitle>
          <DialogDescription>
            {editingPlace
              ? "맛집 정보를 수정하세요."
              : "새로운 맛집 정보를 입력하세요."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">상호명</Label>
            <Input
              id="name"
              placeholder="예: 명동교자 본점"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">주소</Label>
            <Input
              id="address"
              placeholder="예: 서울 중구 명동10길 29"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="call">전화번호</Label>
            <Input
              id="call"
              placeholder="예: 02-776-5348"
              value={formData.call}
              onChange={(e) => handleChange("call", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">카테고리</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleChange("category", value)}
              required
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="카테고리 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="한식">한식</SelectItem>
                <SelectItem value="일식">일식</SelectItem>
                <SelectItem value="중식">중식</SelectItem>
                <SelectItem value="양식">양식</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">사진 URL (선택)</Label>
            <div className="flex gap-2">
              <Input
                id="image"
                placeholder="https://example.com/image.jpg"
                value={formData.image || ""}
                onChange={(e) => handleChange("image", e.target.value)}
              />
              {formData.image && (
                <div className="h-10 w-10 rounded-md overflow-hidden border border-border shrink-0">
                  <img
                    src={formData.image}
                    alt="미리보기"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ImageIcon className="h-3 w-3" />
              이미지 URL을 입력하면 카드에 표시됩니다
            </p>
          </div>
          <div className="space-y-2">
            <Label>평점</Label>
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-all ${
                    formData.rating === star
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                  onClick={() => handleChange("rating", star)}
                >
                  <span className="text-sm font-medium">{star}</span>
                </button>
              ))}
              <div className="ml-2 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < formData.rating
                        ? "fill-accent text-accent"
                        : "fill-muted text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              취소
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? "저장 중..." : editingPlace ? "수정하기" : "등록하기"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
