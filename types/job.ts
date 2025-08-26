export interface Job {
  _id: string;
  title: string;
  dateStart: string;
  dateFinished: string;
  guysAmount: number;
  clientName: string;
  rate: number;
  saturdayRateFrom: string;
  sundayRateFrom: string;
  sundayTo: string;
}

export interface Worker {
  name: string;
  phone?: string;
  profileImage?: any;
}