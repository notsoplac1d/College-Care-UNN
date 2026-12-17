import { NavLink } from "react-router-dom";
import { BookOpen, Compass, Home, MessageSquare, Wallet } from "lucide-react";

const navItems = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Academics", path: "/academics", icon: BookOpen },
  { name: "Spaces", path: "/spaces", icon: MessageSquare },
  { name: "Finance", path: "/finance", icon: Wallet },
  { name: "Guide", path: "/guide", icon: Compass },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center py-2.5 z-50 max-w-md mx-auto px-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "flex flex-col items-center text-unn-green font-semibold"
                : "flex flex-col items-center text-gray-500 hover :text-gray-700"
            }
          >
            <Icon size={20} />{" "}
            <span className="text-[11px] mt-1">{item.name}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
