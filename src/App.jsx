import React from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import ItemDetailsPage from "./components/ItemDetailsPage.jsx";
import items from "./data/items.js";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ItemsPage from "./pages/ItemsPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

const routes = {
  "/": HomePage,
  "/home": HomePage,
  "/about": AboutPage,
  "/items": ItemsPage,
  "/contact": ContactPage,
};

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const itemNumber = pathname.match(/^\/items\/(\d+)$/)?.[1];
  const selectedItem = items.find((item) => item.number === itemNumber);
  const Page = routes[pathname];

  return (
    <>
      <SiteHeader />
      <main>
        {selectedItem ? (
          <ItemDetailsPage item={selectedItem} />
        ) : Page ? (
          <Page />
        ) : (
          <section className="section-wrap page-not-found" data-testid="page-not-found">
            <h1>Page not found</h1>
            <a className="text-link" href="/home">Return to the home page</a>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="/home">
          form<span>&</span>field
        </a>
        <p>Thoughtful things for everyday life.</p>
        <span>© {new Date().getFullYear()} Form & Field</span>
      </footer>
    </>
  );
}
