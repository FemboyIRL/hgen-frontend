import { House, People, DoorOpen, CalendarCheck, List, ClipboardCheck, Briefcase, TagFill } from "react-bootstrap-icons"
import CustomersPage from "../adminPages/Customers/customers"
import RoomsPage from "../adminPages/Rooms/rooms"
import MenuItemsPage from "../adminPages/Menu/menu"
import OffersPage from "../adminPages/Offers/offers"
import OrderPage from "../adminPages/Orders/orders"
import EmployeesPage from "../adminPages/Employers/employers"
import AdminDashboard from "../adminPages/Home/home"
import Reservations from "../adminPages/Reservations/reservations"
import NotFound from "../pages/NotFound/not_found"

export const AdminRoutes = () => {
    return [
        {
            path: "home",
            element: <AdminDashboard />,
            title: "Inicio",
            icon: <House size={30} />,
        },
        {
            path: "clients",
            element: <CustomersPage />,
            title: "Clientes",
            icon: <People size={30} />,
        },
        {
            path: "rooms",
            element: <RoomsPage />,
            title: "Habitaciones",
            icon: <DoorOpen size={30} />,
        },
        {
            path: "reservations",
            element: <Reservations />,
            title: "Reservaciones",
            icon: <CalendarCheck size={30} />,
        },
        // {
        //     path: "menu",
        //     element: <MenuItemsPage />,
        //     title: "Menú",
        //     icon: <List size={30} />,
        // },
        // {
        //     path: "orders",
        //     element: <OrderPage />,
        //     title: "Órdenes",
        //     icon: <ClipboardCheck size={30} />,
        // },
        {
            path: "offers",
            element: <OffersPage />,
            title: "Ofertas",
            icon: <TagFill />
        },
        {
            path: "employees",
            element: <EmployeesPage />,
            title: "Empleados",
            icon: <Briefcase size={30} />,
        },
        {
            path: "*",
            element: <NotFound />,
            title: "",
            icon: "",
        },
    ]
}
