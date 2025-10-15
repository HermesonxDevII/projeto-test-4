export interface MenuItem {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<MenuItem>;
  keenthemesIcon?: string;
  bootstrapIcon?: string;
  sub?: Array<MenuItem>;
}

const PartnerMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "dashboard",
        route: "/partner/dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
      },
      {
        heading: "guide",
        route: "/partner/guides",
        keenthemesIcon: "book",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "voucher",
        route: "/partner/vouchers",
        keenthemesIcon: "price-tag",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "customer",
        route: "/partner/customers",
        keenthemesIcon: "people",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "orders",
        route: "/partner/orders",
        keenthemesIcon: "purchase",
        bootstrapIcon: "bi-layers",
      },
    ],
  },
];

export default PartnerMenuConfig;
