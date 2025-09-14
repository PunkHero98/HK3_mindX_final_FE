import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import HomePage from "./app/pages/homePage/HomePage.jsx";
import LoginPage from "./app/pages/loginPage/LoginPage.jsx";
import Navigation from "./app/components/Navigation.jsx";
import AdminLayout from "./app/pages/admin/AdminLayout.jsx";
import TeacherManagement from "./app/pages/admin/teacherPage/TeacherManagement.jsx";
import TeacherPositionPage from "./app/pages/admin/teacherPage/teacherPositionPage/TeacherPositionPage.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground theme-transition">
        <Navigation />

        <Routes>
          {/* Redirect root to homepage */}
          <Route path="/" element={<Navigate to="/homepage" replace />} />

          {/* Main routes */}
          <Route path="/homepage" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              index
              element={
                <div className="text-center py-12">
                  <h1 className="text-3xl font-bold text-foreground mb-4">
                    Admin Dashboard
                  </h1>
                  <p className="text-muted-foreground">
                    Welcome to the admin panel. Select a menu item from the
                    sidebar to get started.
                  </p>
                </div>
              }
            />
            <Route path="teachers" element={<TeacherManagement />} />
            <Route path="students" element={<TeacherPositionPage />} />
            <Route
              path="courses"
              element={
                <div className="text-center py-12">
                  <h1 className="text-2xl font-bold text-foreground">
                    Course Management
                  </h1>
                  <p className="text-muted-foreground">Coming soon...</p>
                </div>
              }
            />
            <Route
              path="schedule"
              element={
                <div className="text-center py-12">
                  <h1 className="text-2xl font-bold text-foreground">
                    Schedule Management
                  </h1>
                  <p className="text-muted-foreground">Coming soon...</p>
                </div>
              }
            />
            <Route
              path="reports"
              element={
                <div className="text-center py-12">
                  <h1 className="text-2xl font-bold text-foreground">
                    Reports
                  </h1>
                  <p className="text-muted-foreground">Coming soon...</p>
                </div>
              }
            />
            <Route
              path="settings"
              element={
                <div className="text-center py-12">
                  <h1 className="text-2xl font-bold text-foreground">
                    Settings
                  </h1>
                  <p className="text-muted-foreground">Coming soon...</p>
                </div>
              }
            />
          </Route>

          {/* Catch all route - redirect to homepage */}
          <Route path="*" element={<Navigate to="/homepage" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
