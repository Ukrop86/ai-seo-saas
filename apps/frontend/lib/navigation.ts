export type NavigationItem = {
  title: string;
  href: string;
};

export const dashboardNavigation: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
  },
  {
    title: "Generate",
    href: "/generate",
  },
  {
    title: "History",
    href: "/history",
  },
  {
    title: "Billing",
    href: "/billing",
  },
  {
    title: "Settings",
    href: "/settings",
  },
];