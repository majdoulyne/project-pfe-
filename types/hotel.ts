export type HotelInfo = {
  name: string;
  stars: number;
  capacity: string;
  environment: string;
};

export type HotelLocation = {
  country: string;
  address: string;
  city: string;
  postal: string;
};

export type HotelRules = {
  children: "yes" | "no";
  pets: "yes" | "no";
  pmr: "yes" | "no";
};