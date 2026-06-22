import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.ts";
import { authService } from "../services/auth.service.ts";
import { ILogin } from "../interfaces/login.interface.ts";
import { IRegister } from "../interfaces/register.interface.ts";


export function useAuth() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, setUser, logout: storeLogout } = useAuthStore();

  const login = async (data: ILogin) => {
    const response = await authService.login(data);
    setUser({
      email: response.data.email,
      token: response.data.token,
      role: response.data.role,
      name: response.data.name,
    });
    navigate("/delivery");
  };

  const register = async (data: IRegister) => {
    await authService.register(data);
    navigate("/auth/login");
  };

  const logout = () => {
    storeLogout();
    navigate("/auth/login");
  };

  return { user, isAuthenticated, isAdmin, login, register, logout };
}
