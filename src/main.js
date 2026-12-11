import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App';
createRoot(document.getElementById('root')).render(_jsx(App, {}));
if ('serviceWorker' in navigator)
    navigator.serviceWorker.register('./' + 'sw.js').catch(() => { });
