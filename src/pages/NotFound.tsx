import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md w-full"
      >
        {/* Big 404 */}
        <div
          className="border-2 border-border bg-card p-10 mb-8"
          style={{ boxShadow: "8px 8px 0px 0px var(--brutal-border)" }}
        >
          <h1 className="font-display text-[120px] font-black leading-none text-primary mb-2">
            404
          </h1>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-6">
            Page not found
          </p>
          <p className="text-muted-foreground text-sm mb-8">
            The page at <code className="font-mono text-primary">{location.pathname}</code> doesn't exist
            or may have been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="brutal-btn">
              <Home className="w-4 h-4" />
              Back Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="brutal-btn-ghost"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          Sigireddy Viswesh
        </p>
      </motion.div>
    </div>
  );
};

export default NotFound;
