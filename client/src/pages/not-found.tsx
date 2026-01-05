import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground grid-bg">
      <div className="glass-card p-12 rounded-2xl text-center max-w-md mx-4">
        <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-10 h-10 text-destructive" />
        </div>
        
        <h1 className="text-4xl font-bold font-display mb-4 text-white">404</h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for has vanished into the blockchain.
        </p>

        <Link href="/">
          <button className="px-8 py-3 bg-primary text-black font-bold rounded-xl hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25">
            Return to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}
