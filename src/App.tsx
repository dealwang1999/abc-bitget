import React from 'react';

import { usePublicTimeQuery } from './network/injectEndpoint';
function App() {
  usePublicTimeQuery({});
  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}

export default App;
