import '@/App.css';
import { router } from '@/routes';
import { theme } from '@/theme';
import { ThemeProvider } from '@mui/material';
import { RouterProvider } from '@tanstack/react-router';
import { FC } from 'react';
const App: FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};
export default App;
