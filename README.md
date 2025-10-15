# RISKIT BV - CMS Website

Een complete Content Management System (CMS) website voor RISKIT BV, een consultancy bedrijf. Deze website biedt zowel een publieke website als een admin panel voor content beheer.

## 🚀 Functionaliteiten

### Publieke Website
- **Homepage** met hero sectie, diensten en call-to-action
- **Over Ons** pagina met team informatie
- **Contact** pagina met contactformulier
- **Dynamische pagina's** die via het admin panel kunnen worden toegevoegd
- **Responsive design** voor alle apparaten

### Admin Panel
- **Dashboard** met overzicht van content en statistieken
- **Werknemers beheer** - toevoegen, bewerken en verwijderen van teamleden
- **Content beheer** - beheren van alle website content
- **Pagina beheer** - maken en beheren van dynamische pagina's
- **Veilige authenticatie** met JWT tokens

## 🛠️ Technologieën

### Backend
- **Node.js** met Express.js
- **MongoDB** voor database
- **JWT** voor authenticatie
- **Multer** voor file uploads
- **Express Validator** voor input validatie

### Frontend
- **React.js** met Vite
- **Material-UI** voor moderne UI componenten
- **React Router** voor navigatie
- **Axios** voor API calls

## 📦 Installatie

### Vereisten
- Node.js (versie 20.9.0 of hoger)
- MongoDB (lokaal of cloud)
- npm of yarn

### Stappen

1. **Clone het project**
   ```bash
   git clone <repository-url>
   cd "RISKIT BV"
   ```

2. **Installeer backend dependencies**
   ```bash
   npm install
   ```

3. **Installeer frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Configureer environment variabelen**
   ```bash
   cp env.example .env
   ```
   
   Bewerk `.env` en voeg je configuratie toe:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/consultancy_cms
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

5. **Start MongoDB**
   - Lokaal: Zorg dat MongoDB draait op je systeem
   - Cloud: Gebruik MongoDB Atlas of een andere cloud service

6. **Start de applicatie**
   ```bash
   npm run dev
   ```

   Dit start zowel de backend (poort 5000) als frontend (poort 3000) servers.

## 🔧 Gebruik

### Eerste Setup

1. **Open de website**: http://localhost:3000
2. **Ga naar admin panel**: http://localhost:3000/admin/login
3. **Maak een admin account** via de register endpoint (alleen voor eerste setup)

### Admin Panel Gebruik

1. **Login** met je admin credentials
2. **Dashboard**: Overzicht van alle content en statistieken
3. **Werknemers**: 
   - Voeg nieuwe teamleden toe
   - Upload foto's
   - Bewerk informatie
   - Stel volgorde in
4. **Content**: 
   - Beheer alle website content
   - Voeg nieuwe content items toe
   - Gebruik HTML voor rijke content
5. **Pagina's**: 
   - Maak nieuwe pagina's
   - Publiceer of bewaar als concept
   - Gebruik slugs voor SEO-vriendelijke URLs

### Content Beheer

Het CMS gebruikt een key-value systeem voor content:
- `home_title` - Hoofdtitel op homepage
- `home_subtitle` - Ondertitel op homepage
- `services_title` - Titel van diensten sectie
- `contact_email` - Contact email adres
- En veel meer...

## 📁 Project Structuur

```
RISKIT BV/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React componenten
│   │   │   ├── admin/      # Admin panel componenten
│   │   │   └── public/     # Publieke website componenten
│   │   └── contexts/       # React contexts
│   └── package.json
├── models/                 # MongoDB modellen
├── routes/                 # Express routes
├── middleware/             # Express middleware
├── uploads/                # Geüploade bestanden
├── server.js              # Main server file
└── package.json
```

## 🔒 Beveiliging

- JWT token authenticatie
- Password hashing met bcrypt
- Input validatie en sanitization
- Protected routes voor admin functionaliteit
- File upload beperkingen

## 🚀 Deployment

### Productie Setup

1. **Build de frontend**:
   ```bash
   cd client
   npm run build
   cd ..
   ```

2. **Start in productie mode**:
   ```bash
   NODE_ENV=production npm start
   ```

3. **Configureer je web server** (nginx, Apache) om statische bestanden te serveren

### Environment Variabelen voor Productie

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_strong_jwt_secret
```

## 📝 API Endpoints

### Authenticatie
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/register` - Register (alleen voor setup)

### Werknemers
- `GET /api/employees` - Get all active employees
- `GET /api/employees/admin` - Get all employees (admin)
- `POST /api/employees` - Create employee (admin)
- `PUT /api/employees/:id` - Update employee (admin)
- `DELETE /api/employees/:id` - Delete employee (admin)

### Content
- `GET /api/content` - Get all content
- `GET /api/content/:key` - Get content by key
- `POST /api/content` - Create/update content (admin)
- `PUT /api/content/:id` - Update content (admin)
- `DELETE /api/content/:id` - Delete content (admin)

### Pagina's
- `GET /api/pages` - Get published pages
- `GET /api/pages/admin` - Get all pages (admin)
- `GET /api/pages/:slug` - Get page by slug
- `POST /api/pages` - Create page (admin)
- `PUT /api/pages/:id` - Update page (admin)
- `DELETE /api/pages/:id` - Delete page (admin)

## 🤝 Ondersteuning

Voor vragen of problemen, neem contact op met het ontwikkelteam.

## 📄 Licentie

Dit project is ontwikkeld voor RISKIT BV. Alle rechten voorbehouden.
