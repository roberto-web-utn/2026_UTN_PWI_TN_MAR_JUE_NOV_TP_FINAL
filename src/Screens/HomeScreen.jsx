import { Outlet, useLocation } from "react-router";
import Navbar from "../componentes/navbar/Navbar";
import Sidebar from "../componentes/sidebar/Sidebar";
import "./HomeScreen.css";

export default function HomeScreen() {
    const location = useLocation()
    // En mobile, "/" muestra solo la lista y "/contact/:id" solo el chat
    const isContactDetail = location.pathname.startsWith("/contact")

    return (
        <div className={`home-screen${isContactDetail ? " home-screen--detail" : ""}`}>
            <Navbar />

            <div className="home-screen__body">
                <Sidebar />
                <main className="chat-panel">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
