import { useTheme } from "../../../hooks/useTheme.js";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground theme-transition">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4">
            Welcome to Homepage
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Đây là trang chủ của ứng dụng. Theme hiện tại:{" "}
            <span className="text-primary font-semibold">{theme}</span>
          </p>
        </header>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
            <h3 className="text-xl font-semibold text-card-foreground mb-3">
              🎨 Theme System
            </h3>
            <p className="text-muted-foreground">
              Hệ thống theme hoàn chỉnh với dark/light mode sử dụng CSS
              variables và Tailwind CSS.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
            <h3 className="text-xl font-semibold text-card-foreground mb-3">
              🧭 React Router
            </h3>
            <p className="text-muted-foreground">
              Routing system với React Router DOM để điều hướng giữa các trang.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 hover:bg-accent hover:text-accent-foreground transition-colors">
            <h3 className="text-xl font-semibold text-card-foreground mb-3">
              ⚡ Vite + React
            </h3>
            <p className="text-muted-foreground">
              Môi trường phát triển nhanh với Vite và React 19 mới nhất.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center space-x-4">
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Get Started
          </button>

          <button className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="bg-muted rounded-lg p-6">
            <div className="text-3xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground mt-1">Responsive</div>
          </div>

          <div className="bg-muted rounded-lg p-6">
            <div className="text-3xl font-bold text-primary">⚡</div>
            <div className="text-sm text-muted-foreground mt-1">Fast</div>
          </div>

          <div className="bg-muted rounded-lg p-6">
            <div className="text-3xl font-bold text-primary">🎨</div>
            <div className="text-sm text-muted-foreground mt-1">Beautiful</div>
          </div>

          <div className="bg-muted rounded-lg p-6">
            <div className="text-3xl font-bold text-primary">🔧</div>
            <div className="text-sm text-muted-foreground mt-1">
              Customizable
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
