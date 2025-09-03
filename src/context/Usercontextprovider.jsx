import React, { useState } from "react";

import usercontext from "./Usercontext";

const Usercontextprovider = ({ children }) => {
  const [user, setuser] = useState(null);
  return (
    <usercontext.Provider value={{ user, setuser }}>
      {children}
    </usercontext.Provider>
  );
};

export default Usercontextprovider;
