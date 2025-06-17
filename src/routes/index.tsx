import Homepage from "../components/pages/homepage/Homepage";
import DetailPage from "../components/pages/detailpage/Detailpage";
import Favouritepage from "../components/pages/favouritepage/Favouritepage";

export const routes = [
  {
    path: "/",
    element: <Homepage />,
  },
  {
    path: "/movie/:id",
    element: <DetailPage />,
  },
  {
    path: '/favorites',
    element: <Favouritepage />,
  },
];
