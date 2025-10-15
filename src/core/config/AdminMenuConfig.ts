export interface MenuItem {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<MenuItem>;
  keenthemesIcon?: string;
  bootstrapIcon?: string;
  sub?: Array<MenuItem>;
}

const AdminMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "dashboard",
        route: "/admin/dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
      },
      {
        heading: "company",
        route: "/admin/companies",
        keenthemesIcon: "home-3",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "guide",
        route: "/admin/guides",
        keenthemesIcon: "book",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "voucher",
        route: "/admin/vouchers",
        keenthemesIcon: "price-tag",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "customer",
        route: "/admin/customers",
        keenthemesIcon: "people",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "orders",
        route: "/admin/orders",
        keenthemesIcon: "purchase",
        bootstrapIcon: "bi-layers",
      },
    ],
  },
  {
    heading: "settings",
    route: "/admin/settings",
    pages: [
      {
        heading: "categories",
        route: "/admin/categories",
        keenthemesIcon: "category",
        bootstrapIcon: "bi-archive"        
      },
      {
        heading: "segments",
        route: "/admin/segments",
        keenthemesIcon: "burger-menu",
        bootstrapIcon: "bi-archive"        
      },
      {
        heading: "users",
        route: "/admin/users",
        keenthemesIcon: "security-user",
        bootstrapIcon: "bi-archive"        
      },
    ],
  },
];

export default AdminMenuConfig;
