import Navbar from "../componentes/navbar/Navbar";
import Sidebar from "../componentes/sidebar/Sidebar";

export default function HomeScreen() {
    return (
        <div className="home-screen">
      <Navbar />
        
            <Sidebar/>
        </div>
    )
}
