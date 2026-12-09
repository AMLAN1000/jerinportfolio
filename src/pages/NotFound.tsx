import { useEffect } from "react";
import { profile } from "@/data/profile";

const NotFound = () => {
  useEffect(() => {
    document.title = `Page not found — ${profile.name}`;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div>
        <p className="label">Error 404</p>
        <h1 className="mt-3 text-5xl">Page not found</h1>
        <p className="mt-3 text-muted-foreground">The page you're looking for doesn't exist.</p>
        <a href="/" className="btn-primary mt-8">Back to portfolio</a>
      </div>
    </main>
  );
};

export default NotFound;
