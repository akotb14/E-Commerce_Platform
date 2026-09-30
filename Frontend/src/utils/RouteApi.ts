export const urlApi = "https://localhost:7240/api" 


const AuthenticationRoutes =urlApi +"/Authentication/"
export const loginApi = AuthenticationRoutes+ "sign-in"

const ApplicationUserRoutes =urlApi +"/ApplicationUser/"
export const signupApi = ApplicationUserRoutes + "create-user"
export const profileUserApi = ApplicationUserRoutes + "profile-user"

const CategoryRoutes = urlApi + "/Category/"
export const CategoriesApi = CategoryRoutes

const BrandsRoutes = urlApi + "/Brand/"
export const BrandsApi = BrandsRoutes

const ProductRoutes = urlApi + "/Product/"
export const productsApi = ProductRoutes
export const productApi = ProductRoutes

const CartRoutes = urlApi + "/Cart/"

export const CreateCartApi = CartRoutes 
export const GetCartApi = CartRoutes 
export const CreateCartItemApi = CartRoutes + "create-item"
export const EditCartItemApi = CartRoutes + "edit-item"
export const RemoveCartItemApi = CartRoutes + "remove-item/"
export const ClearCartItemsApi = CartRoutes + "clear-items"
export const GetCartItemsApi = CartRoutes + "cart-items"
export const GetTotalQuantityCartItemsApi = CartRoutes + "total-quantity"

const OrderRoutes = urlApi + "/Order/"
export const CreateOrderApi = OrderRoutes 
export const GetOrdersApi = OrderRoutes +"orders" 
