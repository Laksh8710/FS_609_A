import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // This connects Redux
import { store } from './app/store';     // This imports your store
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}> 
    <App />
  </Provider>
);