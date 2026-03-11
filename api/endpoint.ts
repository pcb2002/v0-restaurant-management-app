const API_BASE_URL = "https://69b0e4d7adac80b427c350c3.mockapi.io";

export interface Place {
  id: string;
  name: string;
  address: string;
  call: string;
  category: string;
  rating: number;
  image?: string;
}

export type PlaceInput = Omit<Place, "id">;

// 맛집 전체 조회
export async function getPlaces(): Promise<Place[]> {
  const response = await fetch(`${API_BASE_URL}/places`);
  if (!response.ok) {
    throw new Error("맛집 목록을 불러오는데 실패했습니다.");
  }
  return response.json();
}

// 맛집 등록
export async function createPlace(place: PlaceInput): Promise<Place> {
  const response = await fetch(`${API_BASE_URL}/places`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(place),
  });
  if (!response.ok) {
    throw new Error("맛집 등록에 실패했습니다.");
  }
  return response.json();
}

// 맛집 수정
export async function updatePlace(
  id: string,
  place: PlaceInput
): Promise<Place> {
  const response = await fetch(`${API_BASE_URL}/places/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(place),
  });
  if (!response.ok) {
    throw new Error("맛집 수정에 실패했습니다.");
  }
  return response.json();
}

// 맛집 삭제
export async function deletePlace(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/places/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("맛집 삭제에 실패했습니다.");
  }
}
