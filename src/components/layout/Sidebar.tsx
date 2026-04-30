import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ActivitySquare, Activity, LogOut, X } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useUIStore } from '../../store/useUIStore';
import styles from './Layout.module.css';

export default function Sidebar() {
  const location = useLocation();
  const logout = useAuthStore(state => state.logout);
  const { isSidebarOpen, closeSidebar } = useUIStore();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Patients', path: '/patients', icon: Users },
    { name: 'Analytics', path: '/analytics', icon: ActivitySquare },
  ];

  return (
    <>
      <div 
        className={`${styles.sidebarOverlay} ${isSidebarOpen ? styles.sidebarOverlayOpen : ''}`} 
        onClick={closeSidebar} 
      />
      <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <Activity size={28} color="var(--primary)" />
          <span className={`${styles.brandName} gradient-text`}>Raaga OS</span>
          <div className={`${styles.iconBtn} ${styles.closeSidebarBtn}`} onClick={closeSidebar}>
             <X size={20} />
          </div>
        </div>

      <nav className={styles.navLinks}>
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              onClick={() => {
                if(window.innerWidth <= 768) closeSidebar();
              }}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <button className={styles.logoutBtn} onClick={logout}>
          <LogOut size={18} />
          <span>Disconnect</span>
        </button>
      </div>
    </aside>
    </>
  );
}
