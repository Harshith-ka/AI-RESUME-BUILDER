import { Outlet, NavLink } from 'react-router-dom';
import { Layout as LayoutIcon, FileText, Settings, User } from 'lucide-react';
import { clsx } from 'clsx';
import './Layout.css'; // We'll create this for layout specific styles

export const Layout = () => {
    return (
        <div className="app-layout">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="logo-area">
                    <div className="logo-icon">AI</div>
                    <span className="logo-text">Resume</span>
                </div>

                <nav className="nav-menu">
                    <NavLink to="/" className={({ isActive }) => clsx('nav-item', isActive && 'active')}>
                        <LayoutIcon size={20} />
                        <span className="nav-label">Dashboard</span>
                    </NavLink>
                    <NavLink to="/templates" className={({ isActive }) => clsx('nav-item', isActive && 'active')}>
                        <FileText size={20} />
                        <span className="nav-label">Templates</span>
                    </NavLink>
                    <div className="nav-spacer" />
                    <NavLink to="/profile" className={({ isActive }) => clsx('nav-item', isActive && 'active')}>
                        <User size={20} />
                        <span className="nav-label">Profile</span>
                    </NavLink>
                    <NavLink to="/settings" className={({ isActive }) => clsx('nav-item', isActive && 'active')}>
                        <Settings size={20} />
                        <span className="nav-label">Settings</span>
                    </NavLink>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};
