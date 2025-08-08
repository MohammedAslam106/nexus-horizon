# Mini EdTech — Full Stack Developer Evaluation

> Small EdTech learning platform where users can browse courses, view details, and enroll.  
> Backend powered by **GraphQL + Hasura**, frontend built with **Next.js**, **TypeScript**, and **Tailwind CSS**.  
> Authentication is mocked (client-side) for assessment purposes.

**Live demo:** https://nexus-horizon.vercel.app/ 
**Repo:** https://github.com/MohammedAslam106/nexus-horizon

---

## Tech Stack
- **Backend:** GraphQL + Hasura
- **Database:** PostgreSQL
- **Frontend:** Next.js + TypeScript + Tailwind CSS
- **State Management:** Zustand (or React Context)
- **Styling:** Tailwind CSS utility classes
- **Deployment:** Vercel (frontend) + Hasura Cloud (backend)

---

## Features
- Browse all courses
- View single course details
- Enroll in a course
- **Role-based UI:**
  - **Student:** view content only
  - **Professor:** view + edit content
- Mock login stored in `localStorage`
- Responsive UI with Tailwind CSS

# Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/MohammedAslam106/nexus-horizon

2. **Navigate into the project directory**
   ```bash
   cd nexus-horizon

3. **Create a .env file in the root directory and include the following variable names:**
   ```bash
   NEXT_PUBLIC_GRAPHQL_ENDPOINT=<your-hasura-graphql-endpoint>
   HASURA_ADMIN_SECRET=<your-hasura-admin-secret>
   TOKEN_SECRET=<Token Secret For JWT Encoding>

4. **Install dependencies**
   ```bash
   npm install

5. **Pull GraphQL queries**
   ```bash
   npm run codegen
   
6. **Run the development server**
   ```bash
   npm run dev

7. **Open the app in your browser:**
   ```bash
   localhost:3000


  
