import { SidebarMenuGroup } from "../models/sidebar-menu";

export const SIDEBAR_MENU: SidebarMenuGroup[] = [
    {
        title: 'MAIN MENU',
        items: [
            {
                label: 'Dashboard',
                icon: 'bi-grid-1x2-fill',
                route: '/admin/dashboard'
            },
            {
                label: 'Employees',
                icon: 'bi-people-fill',
                route: '/admin/employee'
            },
            {
                label: 'Add Employees',
                icon: 'bi-person-plus-fill',
                route: '/admin/employee-form'
            },
            
            {
                label: 'Projects',
                icon: 'bi-kanban-fill',
                route: '/admin/projects'
            }
        ]
    }
]



