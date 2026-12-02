import { ClipboardList, Send, Users, Truck, BarChart3, type LucideIcon } from "lucide-react";

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  blurb: string;
}

export const dashboardNav: DashboardNavItem[] = [
  {
    id: "orders",
    label: "Orders",
    icon: ClipboardList,
    blurb: "Order intake, status tracking, and fulfillment workflow.",
  },
  {
    id: "dispatch",
    label: "Dispatch",
    icon: Send,
    blurb: "Assign orders to drivers and trucks.",
  },
  {
    id: "drivers",
    label: "Drivers",
    icon: Users,
    blurb: "Driver profiles, assignments, activity tracking.",
  },
  {
    id: "trucks",
    label: "Trucks",
    icon: Truck,
    blurb: "Fleet availability and assignment status.",
  },
  {
    id: "reports",
    label: "Reports",
    icon: BarChart3,
    blurb: "Delivery and driver performance analytics.",
  },
];
