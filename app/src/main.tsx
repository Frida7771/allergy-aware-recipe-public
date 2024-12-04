import { createRoot } from 'react-dom/client'
import App from './App'
import './models/i18n.ts'; // Import the i18n configuration
import { Provider } from 'react-redux';
import { store } from './services/store.ts';


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
