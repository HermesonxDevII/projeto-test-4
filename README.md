# Doubly Admin

Doubly Admin is a Vue.js 3 front-end administrative panel powered by the [Doubly API](https://bitbucket.org/clebersl/doubly-api/src/main/).

## Getting Started

Follow these instructions to configure the application in your development environment and build  it for production.

## Prerequisites

**Ensure you have the following installed:**

- [Node.js](https://nodejs.org/) (v18.x or later)
- [npm](https://www.npmjs.com/) (package manager)
- [Git](https://git-scm.com/) (version control system)

## **Key Libraries/Dependencies**

- [Metronic](https://preview.keenthemes.com/metronic8/vue/docs/index#/doc-overview) (Vue.js admin template)
- [Swiper](https://swiperjs.com/element) (Modern touch slider)

## Installation

### **1. Clone the Repository**

Run the following command to clone the repository:

```bash
git clone https://<your-username>@bitbucket.org/clebersl/doubly-admin-vue.git
cd doubly-admin-vue
```

### **2. Install Dependencies**

Install all required dependencies using npm:

```bash
npm install
```

### 3. **Configure Environment Variables**

Edit the `.env` file with your development environment settings (e.g., API and site URLs). Example:

```bash
VITE_APP_API_URL="http://localhost:80/"
VITE_APP_SITE_URL="http://localhost:3000/"
```

### 4. **Run the Development Server**

Start the application in development mode:

```bash
npm run dev
```

The application will be available at: `http://localhost:5173` (default port).

## **Deployment**

### **Production Deployment Guide**

Follow these steps to deploy the application to a production environment.

### 1. **Build for Production**

Generate optimized production files by running:

```bash
npm run build
```

The compiled files will be available in the `dist/` directory.

### 2. **Commit Changes**

Stage and commit your changes to version control:

```bash
git add .
git commit -m "<message>"
git push origin master
```

### 3. **Update Server Code**

Pull the latest changes on your production server:

```bash
git pull origin master
```

### 4. **Rebuild Docker Containers**

Update and restart your Docker services on production server with:

```bash
docker compose up -d --build
```

### Additional Notes:

- **Cache Management**:
    
    If needed, clear the Cloudflare cache: [Cloudflare Dashboard](https://www.cloudflare.com/pt-br/)