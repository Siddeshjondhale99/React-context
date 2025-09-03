import { useState } from "react";

import "./App.css";
import Usercontextprovider from "./context/Usercontextprovider";
import Login from "./Component/login";
import Profile from "./Component/Profile";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <Usercontextprovider>
      <Login />
      <Profile />
    </Usercontextprovider>
  );
}

export default App;
