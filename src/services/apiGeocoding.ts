export interface Position {
  latitude: number;
  longitude: number;
}

interface ReverseGeocodeResponse {
  locality?: string;
  city?: string;
  postcode?: string;
  countryName?: string;
  [key: string]: unknown;
}

export async function getAddress(
  latitude: number,
  longitude: number
): Promise<ReverseGeocodeResponse> {
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`
  );

  if (!res.ok) throw new Error("Failed getting address");

  const data: ReverseGeocodeResponse = await res.json();
  return data;
}