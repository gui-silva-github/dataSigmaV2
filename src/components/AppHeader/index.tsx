import { useLocation } from "react-router-dom";
import NavLinkItem from "../NavLinkItem";
import { getNavLinks } from "../../utils/links";
import { FaArrowLeft } from "react-icons/fa";
import '../../App.css'

export default function AppHeader() {
    const location = useLocation()
    const currentPath = location.pathname

    const navLinks = getNavLinks(currentPath)

    if (currentPath === '/' || !navLinks){
        return null;
    }

    return (
        <header className="navbar">
            <nav className="nav-links">
                <NavLinkItem to="/" Icon={FaArrowLeft} label="Voltar" />

                {navLinks.map((nav) => (
                    <NavLinkItem key={nav.to} to={nav.to} Icon={nav.icon} label={nav.label} />
                ))}
            </nav>
        </header>
    )
}