import './App.css';
import EmployeeManager from './EmployeeManager';
import CounterError from './CounterError';
import UseLayoutEffect from './UseLayoutEffect';
import UseDeferredValue from './UseDeferredValue';
import HooksError from './HooksError';
import EmployeeForm from './EmployeeForm';
import EmployeeList from './EmployeeList';
import Welcome from './Components/Welcome';
import Counter from './Components/Counter';
import LoggedIn from './Components/UserStatus';
import Users from './Components/Users';
import AlbumList from './AlbumList';

function App() {
  return (
    <div className="App">
      <AlbumList />
      {/* <LoggedIn /> */}
      {/* <Login /> */}
      {/* <Welcome /> */}
      {/* <Counter /> */}
      {/* <Users /> */}
        {/* <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<EmployeeForm />} />
          <Route path="/edit/:email" element={<EmployeeForm />} />
        </Routes> */}
    </div>
  );
}

export default App;