This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Iniciar un nuevo proyecto de React

Si deseas crear una nueva aplicación o un nuevo sitio web completamente con React, te recomendamos que elijas uno de los **frameworks hechos con React** más populares en la comunidad.

Puedes usar React sin un framework, sin embargo, la mayoría de las aplicaciones terminan creando soluciones a problemas comunes como:

- División de código
- Enrutamiento
- Obtención de datos
- Generación de HTML

Al comenzar con un framework, puedes empezar con React rápidamente y evitar tener que construir tu propio framework más adelante.

---

### Frameworks React de nivel de producción

Estos frameworks brindan todas las características que necesitas para implementar y escalar tu aplicación en producción. Todos son de **código abierto** con comunidades activas.

#### Next.js (Pages Router)

[Next.js Pages Router](https://nextjs.org/) es un framework completo de React. Es versátil y te permite crear aplicaciones de cualquier tamaño, desde un blog estático hasta una aplicación dinámica compleja.

```bash
npx create-next-app@latest
```

- Mantenido por [Vercel](https://vercel.com/).
- Se puede implementar en cualquier alojamiento de Node.js, serverless, o tu propio servidor.
- Admite [exportación estática](https://nextjs.org/docs/pages/building-your-application/deploying/static-exports) que no requiere un servidor.
- [Curso introductorio de Next.js](https://nextjs.org/learn)

#### Remix

[Remix](https://remix.run/) es un framework de React con **enrutamiento anidado**. Permite dividir tu aplicación en partes que pueden cargar datos en paralelo y actualizarse en respuesta a las acciones del usuario.

```bash
npx create-remix
```

- Mantenido por [Shopify](https://www.shopify.com/es).
- Al crear un proyecto, debes [elegir su destino de implementación](https://remix.run/docs/en/main/guides/deployment).
- [Tutorial del blog de Remix](https://remix.run/docs/en/main/tutorials/blog) (corto) | [Tutorial de la aplicación](https://remix.run/docs/en/main/tutorials/jokes) (largo)

#### Gatsby

[Gatsby](https://www.gatsbyjs.com/) es un framework de React para **sitios web rápidos respaldados por un CMS**. Su ecosistema es rico en complementos y su capa de datos GraphQL simplifica la integración de contenido, API y servicios.

```bash
npx create-gatsby
```

- Mantenido por [Netlify](https://www.netlify.com/).
- Se puede implementar en cualquier alojamiento estático.
- [Tutorial de Gatsby](https://www.gatsbyjs.com/docs/tutorial/)

#### Expo (para aplicaciones nativas)

[Expo](https://expo.dev/) es un framework de React que te permite crear **aplicaciones web, iOS y Android universales** con interfaces de usuario verdaderamente nativas. Proporciona un SDK para [React Native](https://reactnative.dev/).

```bash
npx create-expo-app
```

- Mantenida por [Expo (empresa)](https://expo.dev/about).
- La creación de aplicaciones es gratuita y puede enviarlas a las tiendas de Google y Apple sin restricciones.
- [Tutorial de Expo](https://docs.expo.dev/tutorial/introduction/)

---

### Frameworks React de última generación

#### Next.js (App Router)

[El App Router de Next.js](https://nextjs.org/docs) es un **rediseño de las API de Next.js** con el objetivo de cumplir la visión de arquitectura full-stack del equipo de React. Permite obtener datos en componentes asíncronos que se ejecutan en el servidor o durante la compilación.

- Integra funciones de última generación como [React Server Components](https://es.react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components).
- Admite [exportación estática](https://nextjs.org/docs/app/building-your-application/deploying/static-exports) que no requiere un servidor.
- Mantenido por [Vercel](https://vercel.com/).

> **Nota:** El equipo de React está colaborando con Next.js para integrar funciones independientes del framework como React Server Components. Estas funciones están cada día más cerca de estar listas para producción.

---

## Creating a React App from Scratch

If your app has constraints that aren't well served by existing frameworks, you prefer to build your own framework, or you simply want to learn the fundamentals of a React app, you can **create a React app from scratch**.

---

### Step 1: Install a Build Tool

The first step is to install a build tool like **Vite**, **Parcel**, or **Rsbuild**. These tools bundle and run your source code, provide a local dev server, and a build command for production deployment.

#### Vite

[Vite](https://vitejs.dev/) aims to provide a faster and leaner development experience for modern web projects.

```bash
npm create vite@latest my-app -- --template react
```

- Follows an opinionated philosophy with sensible defaults out of the box.
- Rich plugin ecosystem supporting Fast Refresh, JSX, Babel/SWC.
- See the [React plugin](https://vitejs.dev/plugins/#vite-plugin-react) or the [React SWC plugin](https://vitejs.dev/plugins/#vite-plugin-react-swc).
- Already used as the build tool in [React Router](https://reactrouter.com/start/framework/installation), one of the recommended frameworks.

#### Parcel

[Parcel](https://parceljs.org/) combines a great zero-config dev experience with a scalable architecture.

```bash
npm install --save-dev parcel
```

- Supports Fast Refresh, JSX, TypeScript, Flow, and styles out of the box.
- See the [Parcel React guide](https://parceljs.org/recipes/react/#getting-started).

#### Rsbuild

[Rsbuild](https://rsbuild.dev/) is an Rspack-powered build tool with carefully tuned defaults and performance optimizations.

```bash
npx create-rsbuild --template react
```

- Built-in support for Fast Refresh, JSX, TypeScript, and styles.
- See the [Rsbuild React guide](https://rsbuild.dev/guide/framework/react).

> **Note — Metro for React Native:** If you're starting from scratch with React Native, use [Metro](https://metrobundler.dev/). Metro supports bundling for iOS and Android, but lacks many features compared to the tools above. Use Vite, Parcel, or Rsbuild unless your project requires React Native support.

---

### Step 2: Build Common Application Patterns

The build tools above start with a client-only **Single Page Application (SPA)** but don't include solutions for routing, data fetching, or styling. The React ecosystem has many tools for these problems.

#### Routing

Routing determines what content or pages to display when a user visits a specific URL. You need a router to map URLs to different parts of your app, handle nested routes, route params, and query params.

Routers are a core part of modern apps and typically integrate with data fetching (including prefetching), code splitting, and page rendering strategies.

**Suggested libraries:**
- [React Router](https://reactrouter.com/start/data/custom)
- [TanStack Router](https://tanstack.com/router/latest)

#### Data Fetching

Fetching data from a server or other data source is a key part of most apps. Doing it correctly requires handling loading states, error states, and caching — which can be complex.

Purpose-built data fetching libraries handle the hard work of fetching and caching data for you, letting you focus on **what data your app needs** and **how to display it**.

> **Tip:** Fetching data directly in components can lead to network request waterfalls and slow load times. Prefer fetching data in **route loaders** or **on the server** whenever possible so data for an entire page can be fetched at once.

**For REST backends and APIs:**
- [React Query (TanStack Query)](https://tanstack.com/query/latest)
- [SWR](https://swr.vercel.app/)
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)

**For GraphQL APIs:**
- [Apollo Client](https://www.apollographql.com/docs/react)
- [Relay](https://relay.dev/)

#### Code Splitting

Code splitting is the process of breaking your app into smaller bundles that can be **loaded on demand**. As your app grows with new features and dependencies, sending all the code before the app can be used causes slow load times.

- [Lazy loading](https://react.dev/reference/react/lazy) with `React.lazy` can help, but may cause waterfalls if the loaded component also fetches data after rendering.
- **Route-based code splitting**, integrated with bundling and data fetching, reduces both the initial load time and [Largest Contentful Paint (LCP)](https://web.dev/articles/lcp).

**Build tool docs for code splitting:**
- [Vite — Build Optimizations](https://vitejs.dev/guide/features.html#build-optimizations)
- [Parcel — Code Splitting](https://parceljs.org/features/code-splitting/)
- [Rsbuild — Code Splitting](https://rsbuild.dev/guide/optimization/code-splitting)

---

### Step 3: Improve Application Performance with Rendering Strategies

Since build tools default to SPAs, you may need to implement other [rendering patterns](https://www.patterns.dev/vanilla/rendering-patterns) as your app grows:

| Strategy | Description | Best For |
|---|---|---|
| **SPA** (Single-Page App) | Loads one HTML page, updates dynamically via JS. Default for most build tools. | Simple apps, dashboards |
| **SSR** (Server-Side Rendering) | Renders pages on the server and sends fully rendered HTML to the client. Improves performance but more complex to set up. See [Vite SSR guide](https://vitejs.dev/guide/ssr). | Content-heavy pages, SEO |
| **SSG** (Static Site Generation) | Generates static HTML files at build time. See [Vite SSG guide](https://vitejs.dev/guide/ssr#pre-rendering-ssg). | Blogs, docs, landing pages |
| **RSC** (React Server Components) | Mix build-time, server-only, and interactive components in a single React tree. Requires expertise to set up. See [Parcel RSC examples](https://github.com/parcel-bundler/rsc-examples). | Advanced full-stack apps |

> **Key insight:** Your rendering strategies should integrate with your router so each route can choose its own strategy independently — e.g., your landing page uses SSG for speed while a content feed uses SSR for freshness. This avoids rewriting your entire app.

Using the right rendering strategy per route can reduce:
- **[Time to First Byte (TTFB)](https://web.dev/articles/ttfb)** — how fast the server responds
- **[First Contentful Paint (FCP)](https://web.dev/articles/fcp)** — how fast the first content appears
- **[Largest Contentful Paint (LCP)](https://web.dev/articles/lcp)** — how fast the main content renders

---

### Summary

Building a React app from scratch gives you full control, but comes with many challenges — routing, data fetching, code splitting, and rendering are all interconnected problems that require deep expertise.

If you don't want to solve these problems yourself, consider [starting with a framework](https://react.dev/learn/creating-a-react-app) that provides these features out of the box.
