import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Uhome from './components/Uhome';
import Cabs from './components/Cabs';
import BookCab from './components/BookCab';
import Mybookings from './components/Mybookings';

import Alogin from './components/Alogin';
import Aregister from './components/Aregister';
import Ahome from './components/Ahome';
import Users from './components/Users';
import UserEdit from './components/UserEdit';
import Bookings from './components/Bookings';
import Acabs from './components/Acabs';
import Acabedit from './components/Acabedit';
import Addcar from './components/Addcar';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User side */}
        <Route path="/uhome" element={<Uhome />} />
        <Route path="/cabs" element={<Cabs />} />
        <Route path="/bookcab/:id" element={<BookCab />} />
        <Route path="/mybookings" element={<Mybookings />} />

        {/* Admin side */}
        <Route path="/alogin" element={<Alogin />} />
        <Route path="/aregister" element={<Aregister />} />
        <Route path="/ahome" element={<Ahome />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/edit/:id" element={<UserEdit />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/acabs" element={<Acabs />} />
        <Route path="/acabs/edit/:id" element={<Acabedit />} />
        <Route path="/addcar" element={<Addcar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
