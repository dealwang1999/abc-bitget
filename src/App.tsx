import React from 'react';
import CheckSign from '@/utils/checkSign';

import { usePublicTimeQuery } from './network/injectEndpoint';
function App() {
  const abc = usePublicTimeQuery({})
  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}

export default App;