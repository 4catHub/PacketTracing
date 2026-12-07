import { useState, useEffect, useRef } from "react";
import { Link, Route, Switch, useLocation } from "wouter";
import { Moon, Sun } from "lucide-react";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Detail from "./pages/Detail";
import NotFound from "./pages/not-found";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import { CATEGORIES, CONTENT_CATEGORIES } from "./data/content/categories";
import { applySeoToDocument, getSeo } from "./lib/seo";
import SideAds from "./components/SideAds";

function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else if (stored === "light") {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      }
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-0 min-h-16 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-2 gap-y-1">
        <Link href="/" className="font-mono font-bold text-sm sm:text-xl tracking-tight text-primary flex items-center gap-2" data-testid="link-home">
          PackeTracing
        </Link>
        <nav aria-label="주요 카테고리" className="order-3 sm:order-none w-full sm:w-auto flex items-center justify-center gap-1 text-xs sm:text-sm">
          {CATEGORIES.map((category) => {
            const { path, label } = CONTENT_CATEGORIES[category];
            return (
              <Link key={category} href={`/category/${path}`} className="px-1.5 sm:px-3 py-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                {label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={toggleTheme}
          className="shrink-0 p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-theme-toggle"
          aria-label="테마 전환"
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
}

function LegacyMessageDeliveryRedirect() {
  const [, navigate] = useLocation();
  useEffect(() => {
    navigate("/architectures/sms-alimtalk-delivery", { replace: true });
  }, [navigate]);
  return <p className="text-sm text-muted-foreground">아키텍처 페이지로 이동 중...</p>;
}

export default function App() {
  const [location] = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const path = location.replace(/\/+$/, "") || "/";
  const showSideAds = path === "/" ||
    CATEGORIES.some((category) => path === `/category/${CONTENT_CATEGORIES[category].path}`) ||
    getSeo(path).ogType === "article";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    applySeoToDocument(location);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main ref={mainRef} className="relative flex-1 container mx-auto px-4 py-8">
        <SideAds enabled={showSideAds} mainRef={mainRef} location={location} />
        <div className={showSideAds ? "max-w-5xl mx-auto" : undefined}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/category/:cat" component={Category} />
            <Route path="/workflows/sms-alimtalk-delivery" component={LegacyMessageDeliveryRedirect} />
            {CATEGORIES.map((category) => (
              <Route key={category} path={`/${CONTENT_CATEGORIES[category].path}/:slug`} component={Detail} />
            ))}
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy" component={Privacy} />
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>
      <footer className="border-t border-border text-sm text-muted-foreground">
        <div className="container mx-auto px-4 py-6 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/about" className="hover:text-foreground">서비스 소개</Link>
          <Link href="/contact" className="hover:text-foreground">문의·오류 제보</Link>
          <Link href="/privacy" className="hover:text-foreground">개인정보처리방침</Link>
        </div>
      </footer>
    </div>
  );
}
