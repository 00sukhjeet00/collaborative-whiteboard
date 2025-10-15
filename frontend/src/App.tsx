import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "./utils/constant";
import Rooms from "./pages/rooms";
import WhiteBoard from "./pages/whiteboard";
import Login from "./pages/login";
import Signup from "./pages/signup";
import type { JSX } from "react/jsx-dev-runtime";

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to={ROUTES.LOGIN} />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={ROUTES.ROOMS}
          element={
            <PrivateRoute>
              <Rooms />
            </PrivateRoute>
          }
        />
        <Route
          path={ROUTES.WHITE_BOARD}
          element={
            <PrivateRoute>
              <WhiteBoard />
            </PrivateRoute>
          }
        />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.SIGNUP} element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
