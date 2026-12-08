import { SidebarMenuGroup } from "../models/sidebar-menu";

export const SIDEBAR_MENU: SidebarMenuGroup[] = [
    {
        title: 'MAIN MENU',
        items: [
            {
                label: 'Dashboard',
                icons: 'fa-solid fa-gauge',
                route: '/admin/dashboard'
            },
            {
                label: 'Employees',
                icons: 'bi-people',
                route: '/admin/employee'
            },
            {
                label: 'Projects',
                icons: 'bi-people',
                route: '/admin/projects'
            }
        ]
    }
]



