export class CreateTaskDto {
  taskId: number;
  taskName: string;
  taskDescription: string;
  startDate: Date;
  endDate: Date;
  joinedAt: Date;
  listId:number;
}
