export enum FilterType {
  ALL = "all",
  ACTIVE = "active",
  COMPLETED = "completed",
}

export interface ITodo {
  _id: string;
  title: string;
  description: string;
  done: boolean;
}


export type todoFormFields = Pick<ITodo, "title" | "description">