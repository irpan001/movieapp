import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import { PRIMARY_NAV_ITEMS } from '../../constant/header';

type Props = {
  children: React.ReactNode;
};

const queryClient = new QueryClient();

const MainLayout: React.FC<Props> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar navItems={PRIMARY_NAV_ITEMS} />
        {children}
        <Footer />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default MainLayout;
