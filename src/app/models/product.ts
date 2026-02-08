export interface Product {
  id?: number;
  title: string;
  code: string;
  status: "NEW" | "OK";
  description?: string;
}
