import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import Transactions from '../pages/Transactions';
import TransactionDetail from '../pages/TransactionDetail';
import Statistics from '../pages/Statistics';
import Budgets from '../pages/Budgets';
import Categories from '../pages/Categories';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Dashboard />,
      },
      {
        path: '/transactions',
        element: <Transactions />,
      },
      {
        path: '/transactions/:id',
        element: <TransactionDetail />,
      },
      {
        path: '/statistics',
        element: <Statistics />,
      },
      {
        path: '/budgets',
        element: <Budgets />,
      },
      {
        path: '/categories',
        element: <Categories />,
      },
    ],
  },
]);

export default router;
