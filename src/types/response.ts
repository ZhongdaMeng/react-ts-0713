// 假设后端返回的数据结构如下：
// { code: number, message: string, data: unknown }
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}