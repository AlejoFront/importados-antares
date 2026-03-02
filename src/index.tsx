import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from 'App';
import store from 'store'
import './shared/assets/sass/globals.scss';
import { LanguageProvider, UserPreferencesProvider } from 'shared/context';

if (typeof window !== 'undefined') {
  if (!Array.prototype.find) {
    import('core-js/features/array/find');
  }
  if (!String.prototype.startsWith) {
    import('core-js/features/string/starts-with');
  }
  if (!String.prototype.endsWith) {
    import('core-js/features/string/ends-with');
  }
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <UserPreferencesProvider  >
      <LanguageProvider>
        <Provider store={store}>
          <App />
        </Provider>
      </LanguageProvider>
    </UserPreferencesProvider>
  </React.StrictMode>
);
