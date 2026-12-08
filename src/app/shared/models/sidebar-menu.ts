export interface SidebarMenuItem{
    label:string,
    icons:string,
    route:string
}

export interface SidebarMenuGroup {
  title: string;
  items: SidebarMenuItem[];
}