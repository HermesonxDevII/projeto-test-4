export interface MenuItem {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<MenuItem>;
  keenthemesIcon?: string;
  bootstrapIcon?: string;
  sub?: Array<MenuItem>;
}

const CompanyMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "dashboard",
        route: "/company/dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
      },
      {
        heading: "linkedGuides",
        route: "/company/guides",
        keenthemesIcon: "book",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "vouchersAvailableText",
        route: "/company/vouchers",
        keenthemesIcon: "price-tag",
        bootstrapIcon: "bi-layers",
      },
      {
        heading: "usedVouchers",
        route: "/company/used-vouchers",
        keenthemesIcon: "like-tag",
        bootstrapIcon: "bi-layers",
      },
    ],
  },
];

export default CompanyMenuConfig;
