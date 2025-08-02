export interface NavChild {
  id?: number;
  name: string;
  link?: string;
}

export interface Nav {
  id?: number;
  name: string;
  link?: string;
  child?: NavChild[];
}
