export interface Task {
  _id:string,
  category:string,
  title:string,
  description:string,
  priority: string;
  status:string,
  deadline:Date,
  userid:string,
  createdAt:string
}
