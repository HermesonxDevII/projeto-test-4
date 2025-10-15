import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import JwtService from "@/core/services/JwtService";

export interface User {
  name: string;
  username: string;
  email: string;
  password: string;
  accessToken: string;
  device_name: string;
  user:{
    userId: string;
    userCompany:{
      companyId:{
        type:string;
        default:null
      }
    }
    userName: string;
    userEmail: string;
    userNameInitial:string;
    userPhotoProfile: string;
    email: string;
    _userRole:string;
    userRoleId:number;
    userLanguage:{
      languageId: string;
      languageName: string;
      languageShortCode: string;
    }
  }
}

export const useAuthStore = defineStore("auth", () => {
  const errors = ref({});
  const user = ref<User>({} as User);
  const userInfo = ref({});
  const isAuthenticated = ref(!!JwtService.getToken());

  function setAuth(authUser: User) {
    isAuthenticated.value = true;
    user.value = authUser;
    
    userInfo.value = {
      userId:authUser.user.userId,
      userName:user.value.user.userName,
      userEmail:user.value.user.userEmail,
      userRole:user.value.user._userRole,
      userRoleId:user.value.user.userRoleId,
      userNameInitial:user.value.user.userNameInitial,
      userPhotoProfile:user.value.user.userPhotoProfile,
      userCompany:user.value.user?.userCompany?.companyId,
      userLanguage:user.value.user?.userLanguage?.languageShortCode
    }
    errors.value = {};
    JwtService.saveToken(user.value.accessToken);
    JwtService.saveUserInfo(JSON.stringify(userInfo.value));
  }

  function setError(error: any) {
    errors.value = { ...error };
  }

  function purgeAuth() {
    isAuthenticated.value = false;
    user.value = {} as User;
    errors.value = [];
    JwtService.destroyToken();
    JwtService.destroyUserInfo();
    return ApiService.post("auth/logout", {})
  }

  function getUserInfo() {
    return JwtService.getUserInfo();
  }

  function getCurrentUserPhoto() {
    let user = getUserInfo();
    if(user.userPhotoProfile) {
      return import.meta.env.VITE_APP_API_URL+user.userPhotoProfile;
    }
    return false;    
  }

  function login(credentials: User) {
    return ApiService.post("auth/login", credentials)
      .then(({ data }) => {        
        setAuth(data);
        return data;
      })
      .catch(({ response }) => {
        setError(response.data.errors);
        return response.data.errors;
      });
  }

  function logout() {    
    purgeAuth();    
  }

  function register(credentials: User) {
    return ApiService.post("register", credentials)
      .then(({ data }) => {
        setAuth(data);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function forgotPassword(email: string) {
    return ApiService.post("auth/forgot-password", email)
      .then((data) => {
        setError(data);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function passwordReset(email: string) {
    return ApiService.post("auth/reset-password", email)
      .then(() => {
        setError({});
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function verifyAuth() {
    if (JwtService.getToken()) {
      ApiService.setHeader();
      ApiService.get("auth/me")
      .catch(({ response }) => {
          setError(response.data.errors);
          purgeAuth();
        });
    } else {
      purgeAuth();
    }
  }

  return {
    errors,
    user,
    isAuthenticated,
    login,
    logout,
    register,
    forgotPassword,
    passwordReset,
    verifyAuth,
    getUserInfo,
    getCurrentUserPhoto,
  };
});
