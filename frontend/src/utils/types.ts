type UserId = string;

export interface Room {
  _id: string;
  name: string;
  createdBy: UserId;
  participants: UserId[];
  createdAt: Date;
}

export interface DrawData {
  x: number;
  y: number;
  color: string;
  size: number;
}
