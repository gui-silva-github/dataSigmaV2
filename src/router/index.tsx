import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import HomePage from '../pages/Home/Home';
import TablePage from '../pages/Table/Table';
import TextPage from '../pages/Text/Text';
import ClassPage from '../pages/Class/Class';
import VacPage from "../pages/Layout/Vac"
import VadPage from "../pages/Layout/Vad"
import FirstEquationPage from "../pages/FirstEquation/FirstEquation"
import SecondEquationPage from "../pages/SecondEquation/SecondEquation"
import UniformPage from '../pages/Uniform/Uniform';
import ExponencialPage from "../pages/Exponencial/Exponencial"
import NormalPage from "../pages/Normal/Normal"
import BinomialPage from "../pages/Binomial/Binomial"
import PoissonPage from "../pages/Poisson/Poisson"

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'table', element: <TablePage /> },
      { path: 'text', element: <TextPage /> },
      { path: 'class', element: <ClassPage /> },
      {
        path: 'vac', element: <VacPage />,
        children: [
          { path: 'uniform', element: <UniformPage /> },
          { path: 'exponencial', element: <ExponencialPage /> },
          { path: 'normal', element: <NormalPage /> },
        ]
      },
      {
        path: 'vad', element: <VadPage />,
        children: [
          { path: 'binomial', element: <BinomialPage /> },
          { path: 'poisson', element: <PoissonPage /> },
        ]
      },
      { path: 'first-equation', element: <FirstEquationPage /> },
      { path: 'second-equation', element: <SecondEquationPage /> },
    ],
  },
]);

export default router