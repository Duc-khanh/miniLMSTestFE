import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import ParentStudentPage from './pages/ParentStudentPage';
import RegistrationPage from './pages/RegistrationPage';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static" sx={{ mb: 4 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Mini LMS - Admin</Typography>
          <Button color="inherit" component={Link} to="/">Học sinh & Phụ huynh</Button>
          <Button color="inherit" component={Link} to="/register">Đăng ký lớp</Button>
        </Toolbar>
      </AppBar>
      <Container>
        <Routes>
          <Route path="/" element={<ParentStudentPage />} />
          <Route path="/register" element={<RegistrationPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;