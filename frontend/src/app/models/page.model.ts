// Same shape as the Page JSON returned by Spring Boot (pagination)
export interface Page<T> {
  content: T[];          // the items of this page
  number: number;        // page number, starts from 0
  totalPages: number;
  totalElements: number;
}
