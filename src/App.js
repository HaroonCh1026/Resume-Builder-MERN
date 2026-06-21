import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect
} from "react-router-dom";

import Header from "./components/Header/Header";
import Body from "./components/Body/Body";
import Login from "./components/Authentication/Login";
import Signup from "./components/Authentication/Signup";
import Profile from "./components/Profile/Profile";
import ForgotPassword from "./components/Authentication/ForgotPassword";
import Navbar from "./components/Body/Navbar";
import { AuthProvider, useAuth } from "./components/context/AuthContext";
import "./App.css";

// ProtectedRoute component
const ProtectedRoute = ({ component: Component, ...rest }) => {
  const { currentUser } = useAuth();
  return (
    <Route
      {...rest}
      render={(props) =>
        currentUser ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );
};

// Layout with Navbar + Header
const MainLayout = ({ children }) => (
  <>
    <Navbar />
    <Header />
    <div className="App">{children}</div>
  </>
);

// Layout with only Navbar (for login, signup, forgot password)
const AuthLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Switch>
          {/* Auth pages: only Navbar */}
          <Route path="/login">
            <AuthLayout>
              <Login />
            </AuthLayout>
          </Route>

          <Route path="/signup">
            <AuthLayout>
              <Signup />
            </AuthLayout>
          </Route>

          <Route path="/forgot-password">
            <AuthLayout>
              <ForgotPassword />
            </AuthLayout>
          </Route>

          {/* Protected + Main layout pages */}
          <ProtectedRoute path="/profile" component={(props) => (
            <MainLayout>
              <Profile {...props} />
            </MainLayout>
          )} />

          <ProtectedRoute path="/resume/:resumeId" component={(props) => (
            <MainLayout>
              <Body {...props} />
            </MainLayout>
          )} />

          <Route exact path="/">
            <MainLayout>
              <Body />
            </MainLayout>
          </Route>
        </Switch>
      </Router>
    </AuthProvider>
  );
}

export default App;
