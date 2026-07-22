export interface Task {
  _id:string,
  category:string,
  title:string,
  description:string,
  status:Enumerator,
  deadline:string,
  userid:string,
  createdAt:string
}
