import { NavLink } from "react-router-dom";
import type { INavLinkItem } from "../../interfaces/NavLinkItem";
import '../../App.css';

export default function NavLinkItem({ to, Icon, label }: INavLinkItem){
    return (
        <NavLink to={to} className="nav-item">
            <Icon size={30} />
            <span>{label}</span>
        </NavLink>
    )
}