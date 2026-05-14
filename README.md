# 🇲🇦 Recommandation des Sites Touristiques — Spring Boot + React

Migration du projet Django vers **Spring Boot (Java)** + **React JS**.

---

## 🏗️ Architecture

```
tourist-app/
├── backend/          ← Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/rst/tourist/
│       ├── entity/       ← JPA Entities (CustomUser, TouristSite, Review, Interaction)
│       ├── repository/   ← Spring Data JPA Repositories
│       ├── controller/   ← REST Controllers
│       ├── dto/          ← Data Transfer Objects
│       ├── security/     ← JWT Auth Filter + Util
│       └── config/       ← Security Config (CORS, JWT, BCrypt)
│
└── frontend/         ← React JS
    └── src/
        ├── pages/        ← Home, SiteDetail, Login, Register, Profile, Favorites
        ├── components/   ← Navbar
        ├── services/     ← Axios API service
        └── context/      ← AuthContext (JWT storage)
```

---

## 🚀 How to Run

### Backend (Spring Boot)

**Requirements:** Java 17+, Maven

```bash
cd backend
mvn spring-boot:run
```

The API starts at **http://localhost:8080**  
H2 console available at **http://localhost:8080/h2-console** (dev only)

### Frontend (React)

**Requirements:** Node.js 16+, npm

```bash
cd frontend
npm install
npm start
```

The app opens at **http://localhost:3000**

---

## 🔗 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register |
| POST | `/api/auth/login` | ❌ | Login → JWT token |
| GET | `/api/sites` | ❌ | List sites (with filters) |
| GET | `/api/sites/{id}` | ❌ | Site detail |
| POST | `/api/sites` | ADMIN | Create site |
| PUT | `/api/sites/{id}` | ADMIN | Update site |
| DELETE | `/api/sites/{id}` | ADMIN | Delete site |
| GET | `/api/reviews/site/{siteId}` | ❌ | Site reviews |
| POST | `/api/reviews` | ✅ | Create review |
| DELETE | `/api/reviews/{id}` | ✅ | Delete review |
| GET | `/api/interactions/favorites` | ✅ | My favorites |
| GET | `/api/interactions/visited` | ✅ | My visited |
| POST | `/api/interactions/toggle` | ✅ | Toggle favorite/visited |
| GET | `/api/users/me` | ✅ | My profile |
| PUT | `/api/users/me` | ✅ | Update profile |

---

## 🗄️ Database

By default uses **H2 in-memory** (dev).  
To switch to **MySQL**, edit `application.properties` and uncomment the MySQL section.

---

## Django → Spring Boot Mapping

| Django | Spring Boot |
|--------|-------------|
| `models.py` | JPA `@Entity` classes |
| `views.py` | `@RestController` |
| `urls.py` | `@RequestMapping` |
| Django Auth | Spring Security + JWT |
| `serializers.py` | DTO classes |
| `Jazzmin Admin` | H2 Console + custom admin endpoints |
| `SQLite` | H2 (dev) / MySQL (prod) |
