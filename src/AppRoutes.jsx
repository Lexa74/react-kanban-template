import { Routes, Route, Navigate } from 'react-router-dom';
import MainPage from './pages/MainPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import NewTaskPage from './pages/NewTaskPage';
import BrowseTaskPage from './pages/BrowseTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import NotFoundPage from './pages/NotFoundPage';
import ExitPage from './pages/ExitPage'; //

function AppRoutes({ isAuth, setIsAuth }) {
  return (
    <Routes>
      <Route 
        path="/" 
        element={isAuth ? <MainPage /> : <Navigate to="/signin" />} 
      />

      <Route path="/signin" element={<SignInPage setIsAuth={setIsAuth} />} />
      <Route path="/signup" element={<SignUpPage />} />

      <Route path="/new-task" element={isAuth ? <NewTaskPage /> : <Navigate to="/signin" />} />
      <Route path="/browse-task/:id" element={isAuth ? <BrowseTaskPage /> : <Navigate to="/signin" />} />
      <Route path="/edit-task/:id" element={isAuth ? <EditTaskPage /> : <Navigate to="/signin" />} />
      
      <Route path="/exit" element={isAuth ? <ExitPage /> : <Navigate to="/signin" />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;