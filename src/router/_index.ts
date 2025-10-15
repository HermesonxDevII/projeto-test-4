import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useConfigStore } from "@/stores/config";
import i18n from "@/core/plugins/i18n";

const isMobile = function() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

const { t } = i18n.global;

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "admin/dashboard",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "admin/dashboard",
        name: "dashboard_1",
        component: () => import("@/views/admin/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard"
        },
      },
    ],
  },
  {
    path: "/admin/companies",
    redirect: "/404",
    name: "companies",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "companies",
        component: () => import("@/views/admin/companies/CompanyList.vue"),
        meta: {
          pageTitle: t("company", 2),
          breadcrumbs: [t("company", 2)],
          actions: true, 
          searchTitle: "Search Companies",
          actionNewRegister:"companies/create",
          actionEditRegister:"companies/edit",
          actionShowRegister:"companies/show"
        },
      },
      {
        path: "create",
        name:"create_company",
        component: () => import("@/views/admin/companies/CompanyCreate.vue"),
        meta: {
          pageTitle: t("newCompany"),
          breadcrumbs: [t("company", 2)]
        },
      },
      {
        path: "edit/:companyId",
        name:"edit_company",
        component: () => import("@/views/admin/companies/CompanyEdit.vue"),
        meta: {
          pageTitle: t("editCompany"),
          breadcrumbs: [t("company", 2)]
        },
      },
      {
        path: "show/:companyId",
        name:"show_company",
        component: () => import("@/views/admin/companies/CompanyShow.vue"),
        meta: {
          pageTitle: t("companyDetails"),
          breadcrumbs: [t("company", 2)],
          actionEditRegister:import.meta.env.BASE_URL+"admin/companies/edit",
          actionVoucherEditRegister:import.meta.env.BASE_URL+"admin/vouchers/edit",
        },
      },
    ],
  },
  {
    path: "/admin/guides",
    redirect: "/404",
    name: "guides",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "guides",
        component: () => import("@/views/admin/guides/GuideList.vue"),
        meta: {
          pageTitle: t("guide", 2),
          breadcrumbs: [t("guide", 2)],
          actions: true, 
          searchTitle: "Search Vouchers",
          actionNewRegister:"guides/create",
          actionEditRegister:"guides/edit",
          actionShowRegister:"guides/show"
        },
      },
      {
        path: "create",
        name:"create_guide",
        component: () => import("@/views/admin/guides/GuideCreate.vue"),
        meta: {
          pageTitle: t("createGuide"),
          breadcrumbs: [t("guide", 2)]
        },
      },
      {
        path: "edit/:guideId",
        name:"edit_guide",
        component: () => import("@/views/admin/guides/GuideEdit.vue"),
        meta: {
          pageTitle: t("editGuide"),
          breadcrumbs: [t("guide", 2)]
        },
      },
      {
        path: "show/:guideId",
        name:"show",
        component: () => import("@/views/admin/guides/GuideCreate.vue"),
        meta: {
          pageTitle: t("guideDetails"),
          breadcrumbs: [t("guide", 2)],
          actionEditRegister:"/admin/guides/edit",
        },
      },
    ],
  },
  {
    path: "/admin/vouchers",
    redirect: "/404",
    name: "vouchers",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "vouchers",
        component: () => import("@/views/admin/vouchers/VoucherList.vue"),
        meta: {
          pageTitle: t("voucher", 2),
          breadcrumbs: [t("voucher", 2)],
          actions: true, 
          searchTitle: "Search Vouchers",
          actionNewRegister:"vouchers/create",
          actionEditRegister:"vouchers/edit",
          actionShowRegister:"vouchers/show"
        },
      },
      {
        path: "create",
        name:"create_voucher",
        component: () => import("@/views/admin/vouchers/VoucherCreate.vue"),
        meta: {
          pageTitle: t("createVoucher"),
          breadcrumbs: [t("voucher", 2)]
        },
      },
      {
        path: "edit/:voucherId",
        name:"edit",
        component: () => import("@/views/admin/vouchers/VoucherEdit.vue"),
        meta: {
          pageTitle: t("editVoucher"),
          breadcrumbs: [t("voucher", 2)]
        },
      },
    ],
  },
  {
    path: "/admin/customers",
    redirect: "/404",
    name: "customers",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "customers",
        component: () => import("@/views/admin/customers/CustomerList.vue"),
        meta: {
          pageTitle: t("customer", 2),
          breadcrumbs: [t("customer", 2)],
          actions: true, 
          searchTitle: "Search Customers",
          actionEditRegister:"customers/edit",
          actionShowRegister:"customers/show"
        },
      },
      {
        path: "edit/:customerId",
        name:"edit_customer",
        component: () => import("@/views/admin/customers/CustomerEdit.vue"),
        meta: {
          pageTitle: t("editCustomer"),
          breadcrumbs: [t("customer", 2)]
        },
      },
      {
        path: "show/:customerId",
        name:"show_customer",
        component: () => import("@/views/admin/customers/CustomerShow.vue"),
        meta: {
          pageTitle: t("customerDetails"),
          breadcrumbs: [t("customer", 2)],
          actionEditRegister:import.meta.env.BASE_URL+"admin/customers/edit",
          actionShow:import.meta.env.BASE_URL+"admin/customers/order/show",
        },
      },
      {
        path: "order/show/:orderId",
        name:"show_order_customer",
        component: () => import("@/views/admin/customers/CustomerOrderShow.vue"),
        meta: {
          pageTitle: t("customerDetails"),
          breadcrumbs: [t("customer", 2)],
          actionEditRegister:import.meta.env.BASE_URL+"admin/customers/edit",
        },
      },
    ],
  },
  {
    path: "/",
    redirect: "admin/orders",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "admin/orders",
        name: "orders",
        component: () => import("@/views/admin/orders/OrderList.vue"),
        meta: {
          pageTitle: t("orders"),
          breadcrumbs: [t("orders")],
          actionShow:import.meta.env.BASE_URL+"admin/customers/order/show",
        },
      },
    ],
  },
  {
    path: "/admin/categories",
    redirect: "/404",
    name: "categories",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "list_category",
        component: () => import("@/views/admin/categories/CategoryList.vue"),
        meta: {
          pageTitle: t("categories"),
          breadcrumbs: [t("categories")],
          actions: true, 
          searchTitle: "Search Categories",
          actionNewRegister:"categories/create",
          actionEditRegister:"categories/edit",
        },
      },
      {
        path: "create",
        name:"create_category",
        component: () => import("@/views/admin/categories/CategoryCreate.vue"),
        meta: {
          pageTitle: t("newCategory"),
          breadcrumbs: [t("categories")],
          actionList:import.meta.env.BASE_URL+"admin/categories",
        },
      },
      {
        path: "edit/:categoryId",
        name:"edit_category",
        component: () => import("@/views/admin/categories/CategoryEdit.vue"),
        meta: {
          pageTitle: t("editCategory"),
          breadcrumbs: [t("categories")],
          actionList:import.meta.env.BASE_URL+"admin/categories",
        },
      }
    ],
  },
  {
    path: "/admin/segments",
    redirect: "/404",
    name: "segments",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "list_segment",
        component: () => import("@/views/admin/segments/SegmentList.vue"),
        meta: {
          pageTitle: t("segments"),
          breadcrumbs: [t("segments")],
          actions: true, 
          searchTitle: "Search Segments",
          actionNewRegister:"segments/create",
          actionEditRegister:"segments/edit",
        },
      },
      {
        path: "create",
        name:"create_segment",
        component: () => import("@/views/admin/segments/SegmentCreate.vue"),
        meta: {
          pageTitle: t("newSegment"),
          breadcrumbs: [t("segments")],
          actionList:import.meta.env.BASE_URL+"admin/segments",
        },
      },
      {
        path: "edit/:segmentId",
        name:"edit_segment",
        component: () => import("@/views/admin/segments/SegmentEdit.vue"),
        meta: {
          pageTitle: t("editSegment"),
          breadcrumbs: [t("segments")],
          actionList:import.meta.env.BASE_URL+"admin/segments",
        },
      }
    ],
  },
  {
    path: "/admin/users",
    redirect: "/404",
    name: "users",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"admin"
    },
    children: [
      {
        path: "",
        name: "list_user",
        component: () => import("@/views/admin/users/UserList.vue"),
        meta: {
          pageTitle: t("users"),
          breadcrumbs: [t("users")],
          actions: true, 
          searchTitle: "Search Users",
          actionNewRegister:"users/create",
          actionEditRegister:"users/edit",
        },
      },
      {
        path: "create",
        name:"create_user",
        component: () => import("@/views/admin/users/UserCreate.vue"),
        meta: {
          pageTitle: t("newUser"),
          breadcrumbs: [t("users")],
          actionList:"/admin/users",
        },
      },
      {
        path: "edit/:userId",
        name:"edit_user",
        component: () => import("@/views/admin/users/UserEdit.vue"),
        meta: {
          pageTitle: t("editUser"),
          breadcrumbs: [t("users")],
          actionList:"/admin/users",
        },
      }
    ],
  },
  /* Customer Session */
  {
    path: "/",
    redirect: "customer/dashboard",
    component: () => isMobile() 
      ? import("@/layouts/mobile-layout/MobileLayout.vue")
      : import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role: "customer",
      actionShow: import.meta.env.BASE_URL+"customer/orders/show",
    },
    children: [
      {
        path: "customer/dashboard",
        name: "dashboard_2",
        component: () => isMobile() 
          ? import("@/views/customer/mobile/Dashboard.vue")
          : import("@/views/customer/main/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard"
        },
      },
    ],
  },
  {
    path: "/customer/orders",
    redirect: "/404",
    name: "orders_customer",
    component: () => isMobile() 
      ? import("@/layouts/mobile-layout/MobileLayout.vue")
      : import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"customer"
    },
    children: [
      {
        path: "",
        name: "list_orders",
        component: () => isMobile() 
          ? import("@/views/customer/mobile/orders/OrderList.vue")
          : import("@/views/customer/main/orders/OrderList.vue"),
        meta: {
          pageTitle: t("myGuides"),
          breadcrumbs: [t("guide", 2)],
          actions: true, 
          searchTitle: "Pesquisar Guias",
          actionShow:import.meta.env.BASE_URL+"customer/orders/show",
        },
      },
      {
        path: "show/:orderId",
        name:"show_order",
        component: () => isMobile() 
          ? import("@/views/customer/mobile/orders/OrderShow.vue")
          : import("@/views/customer/main/orders/OrderShow.vue"),
        meta: {
          pageTitle: t("guideDetails"),
          breadcrumbs: [t("guide", 2)],
        },
      },
    ],
  },
  {
    path: "/customer/my-profile",
    redirect: "/404",
    name: "my-profile",
    component: () => isMobile() 
      ? import("@/layouts/mobile-layout/MobileLayout.vue")
      : import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"customer"
    },
    children: [
      {
        path: "edit/",
        name:"edit_my_profile",
        component: () => isMobile() 
          ? import("@/views/customer/mobile/MyProfile.vue")
          : import("@/views/customer/main/MyProfile.vue"),
        meta: {
          pageTitle: t("myProfile"),
          caption: t('editMyProfile'),
        },
      }
    ],
  },

  {
    path: "/customer/settings",
    redirect: "/404",
    name: "settings",
    component: () => import("@/layouts/mobile-layout/MobileLayout.vue"),
    meta: {
      middleware: "auth",
      role:"customer"
    },
    children: [
      {
        path: "",
        name:"settings",
        component: () => import("@/views/customer/mobile/Settings.vue"),
        meta: {
          pageTitle: "Configurações",
        },
      }
    ],
  },
  {
    path: "/customer/vouchers/search",
    redirect: "/404",
    name: "vouchers_search_customer",
    component: () => import("@/layouts/mobile-layout/MobileLayout.vue"),
    meta: {
      middleware: "auth",
      role:"customer"
    },
    children: [
      {
        path: "",
        name: "vouchers_search",
        component: () => import("@/views/customer/mobile/vouchers/VoucherSearch.vue"),
        meta: {
          pageTitle: "Buscou, achou, usou!",
          breadcrumbs: ["Guias"],
          actions: true, 
          searchTitle: "Buscar Cumpom",
          actionShow:import.meta.env.BASE_URL+"customer/orders/show",
        },
      },
      {
        path: "results",
        name:"vouchers_result",
        component: () => import("@/views/customer/mobile/vouchers/VoucherResult.vue"),
        meta: {
          pageTitle: "Buscou, achou, usou!",
          breadcrumbs: ["Cumpons"],
        },
      },
    ],
  },

  {
    path: "/customer/guides",
    redirect: "/404",
    name: "guides_customer",
    component: () => import("@/layouts/mobile-layout/MobileLayout.vue"),
    meta: {
      middleware: "auth",
      role:"customer"
    },
    children: [
      {
        path: "",
        name: "guides_list_customer",
        component: () => import("@/views/customer/mobile/guides/GuideList.vue"),
        meta: {
          pageTitle: "Guias",
          breadcrumbs: ["Guias"],
          actions: true, 
          actionShow:"guides/show"
        },
      },
      {
        path: "show/:guideId",
        name:"show_guide_customer",
        component: () => import("@/views/customer/mobile/guides/GuideShow.vue"),
        meta: {
          pageTitle: "Detalhes do Guia",
          breadcrumbs: ["Guias"],
        },
      },
    ],
  },

  /* Company Session */
  {
    path: "/",
    redirect: "company/dashboard",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"company"
    },
    children: [
      {
        path: "company/dashboard",
        name: "dashboard_3",
        component: () => import("@/views/company/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard"
        },
      },
    ],
  },
  {
    path: "/company/my-profile",
    redirect: "/404",
    name: "my-profile_company",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"company"
    },
    children: [
      {
        path: "edit/",
        name:"edit_my_profile_company",
        component: () => import("@/views/company/MyProfile.vue"),
        meta: {
          pageTitle: t("myProfile"),
          caption: t("editMyProfile"),
          breadcrumbs: [t("myProfile")],
        },
      }
    ],
  },
  {
    path: "/company/my-company",
    redirect: "/404",
    name: "my_company_edit",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
      role:"company"
    },
    children: [
      {
        path: "edit/",
        name:"edit_my_company",
        component: () => import("@/views/company/MyCompanyEdit.vue"),
        meta: {
          pageTitle: t("myCompany"),
          caption: t("editMyCompany"),
          breadcrumbs: [t("myCompany")],
        },
      }
    ],
  },
{
  path: "/company/guides",
  redirect: "/404",
  name: "guides_company",
  component: () => import("@/layouts/main-layout/MainLayout.vue"),
  meta: {
    middleware: "auth",
    role:"company"
  },
  children: [
    {
      path: "",
      name: "guides_list_company",
      component: () => import("@/views/company/guides/GuideList.vue"),
      meta: {
        pageTitle: t("guide", 2),
        breadcrumbs: [t("guide", 2)],
        actions: true, 
        searchTitle: "Pesquisar Guia",
        actionShowRegister:"guides/show"
      },
    },
    {
      path: "show/:guideId",
      name:"show_guide_company",
      component: () => import("@/views/company/guides/GuideShow.vue"),
      meta: {
        pageTitle: t("guideDetails"),
        breadcrumbs: [t("guide", 2)],
      },
    },
  ],
},

{
  path: "/company/vouchers",
  redirect: "/404",
  name: "vouchers_company",
  component: () => import("@/layouts/main-layout/MainLayout.vue"),
  meta: {
    middleware: "auth",
    role:"company"
  },
  children: [
    {
      path: "",
      name: "vouchers_list_company",
      component: () => import("@/views/company/vouchers/VoucherList.vue"),
      meta: {
        pageTitle: t("myVouchers"),
        breadcrumbs: [t("voucher", 2)],
        actions: true, 
        searchTitle: "Pesquisar Cupons"
      },
    },
  ],
},

  {
    path: "/",
    component: () => import("@/layouts/AuthLayout.vue"),
    children: [
      {
        path: "/sign-in",
        name: "sign-in",
        component: () =>
          import("@/views/authentication/SignIn.vue"),
        meta: {
          pageTitle: "Login",
        },
      },
      {
        path: "/sign-up",
        name: "sign-up",
        component: () =>
          import("@/views/authentication/SignUp.vue"),
        meta: {
          pageTitle: "Cadastro",
        },
      },
      {
        path: "/forgot-password",
        name: "forgot-password",
        component: () =>
          import("@/views/authentication/ForgotPassword.vue"),
        meta: {
          pageTitle: "Resetar senha",
        },
      },
      {
        path: "/password-reset/:token",
        name: "reset-passwordw",
        component: () =>
          import("@/views/authentication/ResetPassword.vue"),
        meta: {
          pageTitle: "Nova senha",
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/SystemLayout.vue"),
    children: [
      {
        // the 404 route, when none of the above matches
        path: "/404",
        name: "404",
        component: () => import("@/views/Error404.vue"),
        meta: {
          pageTitle: "Error 404",
        },
      },
      {
        path: "/500",
        name: "500",
        component: () => import("@/views/Error500.vue"),
        meta: {
          pageTitle: "Error 500",
        },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const configStore = useConfigStore();

  // current page view title
  document.title = `${t((to.meta.pageTitle as string))} - ${import.meta.env.VITE_APP_NAME}`;

  // reset config to initial state
  configStore.resetLayoutConfig();

  // verify auth token before each page change
  authStore.verifyAuth();  

  // before page access check if page requires authentication
  if (to.meta.middleware == "auth") {
    if (authStore.isAuthenticated) {
      if(to.meta.role == "admin" && authStore.getUserInfo().userRoleId == 1)
        next();
      else if(to.meta.role == "customer" && authStore.getUserInfo().userRoleId == 2)
        next();
      else if(to.meta.role == "company" && authStore.getUserInfo().userRoleId == 3)
        next();
      else if(to.meta.role == "partner" && authStore.getUserInfo().userRoleId == 4)
        next();
      else
        next({ name: "sign-in" });
    } else {
      next({ name: "sign-in" });
    }
  } else {
    next();
  }

  // Scroll page to top on every route change
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});

export default router;
