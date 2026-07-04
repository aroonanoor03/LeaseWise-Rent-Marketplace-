import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import HowItWorks from "./pages/HowItWorks";
import Trust from "./pages/Trust";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";
import ComingSoon from "./pages/ComingSoon";


import Dashboard from "./pages/Dashboard";
import Account from "./pages/Account";
import ListItem from "./pages/ListItem";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ArchitectureDemo from "./pages/ArchitectureDemo";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import CustomerService from "./pages/CustomerService";
import Pricing from "./pages/Pricing";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import ScrollToTop from "./components/ScrollToTop";
import FAQ from "./pages/FAQ";
import AdminLayout from "./components/layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import DisputesManagement from "./pages/admin/DisputesManagement";
import ListingControl from "./pages/admin/ListingControl";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AdminProfile from "./pages/admin/AdminProfile";
import AdminFinance from "./pages/admin/AdminFinance";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminGenericPage from "./pages/admin/AdminGenericPage";
import ProtectedRoute from "./components/ProtectedRoute";

// User Panel Pages
import UserListings from "./pages/user/UserListings";
import UserWallet from "./pages/user/UserWallet";
import UserProfile from "./pages/user/UserProfile";
import UserChat from "./pages/user/UserChat";
import UserWishlist from "./pages/user/UserWishlist";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="categories" element={<Categories />} />
              <Route path="how-it-works" element={<HowItWorks />} />
              <Route path="trust" element={<Trust />} />
              <Route path="product/:id" element={<ProductDetails />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="account" element={<Account />} />
              <Route path="list-item" element={<ProtectedRoute><ListItem /></ProtectedRoute>} />

              <Route path="architecture-demo" element={<ArchitectureDemo />} />

              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="orders" element={<Orders />} />
              <Route path="customer-service" element={<CustomerService />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="terms" element={<Terms />} />
              <Route path="privacy" element={<Privacy />} />

              <Route path="faq" element={<FAQ />} />

              {/* User Panel Routes */}
              <Route path="listings" element={<UserListings />} />
              <Route path="wallet" element={<UserWallet />} />
              <Route path="profile" element={<UserProfile />} />
              <Route path="messages" element={<UserChat />} />
              <Route path="wishlist" element={<UserWishlist />} />

              <Route path="rentals" element={<Orders />} />
              <Route path="support" element={<CustomerService />} />

              {/* Legacy/Unused Placeholders */}
              <Route path="coming-soon" element={<ComingSoon />} />
              <Route path="settings/*" element={<ComingSoon />} />
              <Route path="business/*" element={<ComingSoon />} />
              <Route path="credits" element={<ComingSoon />} />
              <Route path="disputes" element={<ComingSoon />} />
              <Route path="documents" element={<ComingSoon />} />
              <Route path="addresses" element={<ComingSoon />} />
              <Route path="gift-cards" element={<ComingSoon />} />
              <Route path="payments" element={<ComingSoon />} />
              <Route path="family" element={<ComingSoon />} />
              <Route path="digital-services" element={<ComingSoon />} />
              <Route path="lists" element={<ComingSoon />} />
            </Route>

            {/* Auth Routes (Standalone) */}
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            {/* Admin Routes (Secured) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="users/listers" element={<AdminGenericPage title="Lister Verification" />} />

              <Route path="listings" element={<ListingControl />} />
              <Route path="categories" element={<AdminGenericPage title="Category Management" />} />
              <Route path="orders" element={<AdminGenericPage title="Rental Orders" />} />
              <Route path="calendar" element={<AdminGenericPage title="Availability Calendar" />} />
              <Route path="logistics" element={<AdminGenericPage title="Logistics & Delivery" />} />

              <Route path="finance/transactions" element={<AdminFinance />} />
              <Route path="finance/payouts" element={<AdminGenericPage title="Payouts" />} />
              <Route path="finance/deposits" element={<AdminGenericPage title="Security Deposits" />} />
              <Route path="insurance" element={<AdminGenericPage title="Insurance Claims" />} />

              <Route path="disputes" element={<DisputesManagement />} />
              <Route path="damage-reports" element={<AdminGenericPage title="Damage Reports" />} />
              <Route path="reviews" element={<AdminGenericPage title="Reviews & Ratings" />} />

              <Route path="marketing" element={<AdminGenericPage title="Promotions & Coupons" />} />
              <Route path="cms" element={<AdminGenericPage title="Content Management" />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="profile" element={<AdminProfile />} />
              <Route path="analytics" element={<AdminAnalytics />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
