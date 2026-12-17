# Arab Farm | عرب فارم

متجر زراعي أونلاين: بذور، أسمدة، أدوات، ومستلزمات حدائق.

## المشروع
| الجزء | الفولدر | التقنية |
|---|---|---|
| الفرونت إند | `frontend/` | Angular 14 |
| الباك إند | `backend/` | Spring Boot 4 + Spring Data JPA + MySQL |

## التشغيل

### 1) الباك إند
1. شغّل MySQL.
2. افتح `backend/src/main/resources/application.properties` وحط باسورد MySQL بتاعك مكان `YOUR_MYSQL_PASSWORD`.
3. شغّل `ArabiApplication` (من IntelliJ أو `./mvnw spring-boot:run`). الداتابيز `arabi` بتتعمل لوحدها، والبيانات الأولية بتتحط من `data.sql`.
4. السيرفر بيشتغل على http://localhost:8080

### 2) الفرونت إند
```bash
cd frontend
npm install
npx ng serve
```
افتح http://localhost:4200

### حساب الأدمن
`admin@arabfarm.com` / `admin123`

## الـ API
| الطلب | العنوان |
|---|---|
| إنشاء حساب | `POST /user/create` |
| تسجيل دخول | `POST /user/login` |
| الأقسام | `GET /category/get-categories` |
| المنتجات (صفحات) | `GET /product/get-products?pageNumber=0&pageSize=12` |
| منتجات قسم | `GET /product/get-products-by-category/{categoryId}` |
| بحث | `GET /product/search?name=...` |
| إضافة / تعديل / حذف منتج | `POST /product/create` · `PATCH /product/update-product-by-id/{id}` · `DELETE /product/delete-product-by-id/{id}` |
| طلب جديد | `POST /order/create` |
| كل الطلبات / طلبات مستخدم | `GET /order/get-orders` · `GET /order/get-user-orders/{userId}` |
| تغيير حالة طلب | `PATCH /order/update-order-by-id/{id}` |

صور المنتجات من Wikimedia Commons (المصادر في `frontend/src/assets/products/CREDITS.md`).
