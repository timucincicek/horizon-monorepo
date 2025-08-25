export interface ApiResponse<T> {
    Data: T;
    Meta: {
      Code:    number;
      Message: string;
      Errors:  any[];
    };
    ExecutionTime?: number;
  }
  