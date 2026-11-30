import { Suspense } from "react";
import AppRoutes from "./routes/AppRoutes";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <Suspense fallback={<p>Loading...</p>}>
          <AppRoutes />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;

