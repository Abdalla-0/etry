<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a id="readme-top"></a>


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/your_username/etry">
    <img src="public/logo.png" alt="Etry logo" width="80" height="80">
  </a>

  <h3 align="center">Etry (عطري)</h3>

  <p align="center">
    A full-stack perfume e-commerce application, designed in Figma and built with Next.js, Prisma and PostgreSQL.
    <br />
    <a href="https://portfolio-zeta-one-68.vercel.app/en/project/cmpctiqbl0000mtus80kfylq4">View Demo</a>
  </p>
</div>



<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#technical-decisions">Technical Decisions</a></li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project
Etry is a production-ready, full-stack e-commerce application for selling perfumes. It was built from scratch, starting with UI/UX design in Figma and ending with deployment, with a focus on a scalable architecture.

What it includes:
* **Storefront:** product browsing and product pages for perfumes
* **Dynamic pricing & variants:** products with different options (for example sizes) and prices that follow the selected variant
* **Authentication:** user accounts and protected routes
* **Payments:** Stripe integration
* **Multilingual:** multiple languages support <!-- TODO: list the languages and whether RTL is supported -->
* **Admin dashboard:** manage products, variants and orders <!-- TODO: confirm what the dashboard covers -->

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Built With

**Design**

* [Figma](https://www.figma.com/design/2fHPhHfDexMFmphFtPCuuU/Etry?node-id=275-585&t=8NcG1LgWlBJHNYHS-1) as the source of the UI/UX design, from wireframes to final screens

**Frameworks**

* [![Next][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Prisma][Prisma]][Prisma-url]
* [![PostgreSQL][PostgreSQL]][PostgreSQL-url]
* [![Stripe][Stripe]][Stripe-url]
* [![Tailwind][Tailwind CSS]][Tailwind-url]

### Tools & Libraries

| Category | Technologies |
| --- | --- |
| UI & Styling | [Tailwind CSS](https://tailwindcss.com/) · [shadcn/ui](https://ui.shadcn.com/) · [Radix UI](https://www.radix-ui.com/) · [Lucide](https://lucide.dev/) |
| State Management | [Redux Toolkit](https://redux-toolkit.js.org/) · [Redux Persist](https://github.com/rt2zz/redux-persist) |
| Forms & Validation | [React Hook Form](https://react-hook-form.com/) · [Zod](https://zod.dev/) |
| Database & Authentication | [Prisma](https://www.prisma.io/) · [PostgreSQL](https://www.postgresql.org/) · [Auth.js](https://authjs.dev/) |
| Animation & UI Feedback | [Framer Motion](https://motion.dev/) · [Lottie](https://github.com/Gamote/lottie-react) · [Sonner](https://sonner.emilkowal.ski/) |
| Integrations | [Stripe](https://stripe.com/) · [Cloudinary](https://cloudinary.com/) · [Resend](https://resend.com/) |
| Internationalization | [next-intl](https://next-intl.dev/) |
| Additional Utilities | [TanStack Table](https://tanstack.com/table) · [Embla Carousel](https://www.embla-carousel.com/) · [next-themes](https://github.com/pacocoursey/next-themes) · [use-debounce](https://github.com/xnimorz/use-debounce) · [nanoid](https://github.com/ai/nanoid) · [slugify](https://github.com/simov/slugify)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- GETTING STARTED -->
## Getting Started

Follow these steps to run a local copy of the project.

### Prerequisites

* Node.js (LTS)
* npm
  ```sh
  npm install npm@latest -g
  ```
* A PostgreSQL database (local or hosted)
* A Stripe account (test mode is enough for development)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Abdalla-0/etry.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Create your environment file from the template and fill in your own values
   ```sh
   cp .env.example .env
   ```
   Variables the project uses:
   ```env
   # Database
   DATABASE_URL=

   # App
   NEXT_PUBLIC_BASE_URL=

   # Auth.js
   AUTH_SECRET=
   NEXTAUTH_URL=

   # Google OAuth
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=

   # Cloudinary
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=

   # Resend
   RESEND_API_KEY=

   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
   STRIPE_SECRET_KEY=
   STRIPE_WEBHOOK_SECRET=
   ```
   Generate `AUTH_SECRET` with `npx auth secret`. For local Stripe webhooks, run `stripe listen` and copy the signing secret it prints into `STRIPE_WEBHOOK_SECRET`.
4. Set up the database
   ```sh
   npx prisma generate
   npx prisma migrate dev
   npx prisma db seed
   ```
5. Start the dev server
   ```sh
   npm run dev
   ```
6. Open `http://localhost:3000`

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- TECHNICAL DECISIONS -->
## Technical Decisions

* **Design first, code second.** The UI/UX was designed in Figma before implementation, then built page by page.
* **Next.js 15 with TypeScript.** Typed code across the whole app to catch errors early.
* **Prisma with PostgreSQL:** Chosen for its intuitive, developer-friendly ORM experience, making database operations easier to manage as a frontend-focused developer while maintaining type safety and a solid, scalable data layer.
* **Server Actions:** Used instead of traditional API routes to simplify communication between the frontend and backend, reduce boilerplate code, and keep server-side operations clean and type-safe.
* **Dynamic pricing & variants.** Prices come from the selected variant instead of being fixed on the product.
* **Stripe for payments.** Payment handling is delegated to Stripe instead of custom code.
* **Admin dashboard.** Store content and orders are managed from inside the app, not directly in the database.
* **Multilingual from the start.** Text is kept in translation files instead of being hardcoded in components.
* **Scalable structure.** Code is organized by feature and reusable components. <!-- TODO: add a short folder tree if you want -->

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- LESSONS LEARNED -->
## Lessons Learned

- **Business Logic:** Gained a better understanding of how business logic works in a real e-commerce application, including products, variants, orders, and the overall purchasing process.
- **Website Lifecycle:** Learned how a website moves through its lifecycle, from planning and design to development, deployment, and maintenance.
- **User Experience & Business Goals:** Understood how good UI/UX design goes beyond visual appeal, turning user needs into meaningful experiences that support business goals.
- **Figma & Design:** Designing in Figma first makes the build faster and more consistent.
- **Data Modeling:** Learned the importance of planning the database structure early to avoid complex changes as the application grows.
- **Payment Handling:** Gained a better understanding of payment workflows and the importance of handling failed payments, webhooks, and order status updates.
- **Deployment & Hosting:** Gained practical experience deploying applications to Vercel and understanding the importance of hosting configurations and deployment requirements.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- CONTACT -->
## Contact

Abdullah Atef

* LinkedIn: [https://www.linkedin.com/in/abdalla-atef/](https://www.linkedin.com/in/abdalla-atef/)
* GitHub: [https://github.com/Abdalla-0](https://github.com/Abdalla-0)
* Portfolio: [https://portfolio-zeta-one-68.vercel.app/en](https://portfolio-zeta-one-68.vercel.app/en)
* Email: abdalla.ateff0@gmail.com

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/abdalla-atef/
[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Prisma]: https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white
[Prisma-url]: https://www.prisma.io/
[PostgreSQL]: https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white
[PostgreSQL-url]: https://www.postgresql.org/
[Stripe]: https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white
[Stripe-url]: https://stripe.com/
[Tailwind CSS]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/