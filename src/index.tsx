import React from 'react';
import { createRoot } from 'react-dom/client';

import 'lib-flexible/flexible';

import Entry from './entry';

import './styles/reset.css';
import './styles/tailwind.css';

const root = createRoot(document.getElementById('app') as HTMLElement);
root.render(<Entry />);
