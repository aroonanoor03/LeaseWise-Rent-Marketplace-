import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Layout = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />
            <main className="flex-grow pt-16 md:pt-20">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};



export default Layout;
