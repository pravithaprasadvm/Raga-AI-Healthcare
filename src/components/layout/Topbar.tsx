import { useLocation } from 'react-router-dom';
import { Bell, Search, Menu } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { NotificationService } from '../../services/NotificationService';
import { useUIStore } from '../../store/useUIStore';
import styles from './Layout.module.css';

export default function Topbar() {
  const location = useLocation();
  const user = useAuthStore(state => state.user);
  const toggleSidebar = useUIStore(state => state.toggleSidebar);

  // Simple breadcrumb generation logic
  const currentPath = location.pathname.split('/')[1] || 'dashboard';

  return (
    <header className={styles.topbar}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className={`${styles.iconBtn} ${styles.hamburgerBtn}`} onClick={toggleSidebar}>
          <Menu size={20} />
        </div>
        <div className={styles.breadcrumb}>
          {currentPath}
        </div>
      </div>

      <div className={styles.topbarRight}>
        <div className={styles.iconBtn}>
          <Search size={20} />
        </div>
        
        <div 
          className={styles.iconBtn} 
          onClick={() => NotificationService.triggerLocalNotification(
            'Emergency Call: Critical Incident', 
            { body: 'Patient Esther Howard requires immediate assistance in ICU Ward 3.', badge: '/vite.svg' }
          )}
          title="Simulate Alert"
        >
          <Bell size={20} />
          <span className={styles.notificationDot}></span>
        </div>

        <div className={styles.userProfile}>
          <img 
            src={user?.photoURL || "https://i.pravatar.cc/150"} 
            alt="Profile" 
            className={styles.avatar}
          />
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.displayName || 'Unknown Doctor'}</span>
            <span className={styles.userRole}>Lead Physician</span>
          </div>
        </div>
      </div>
    </header>
  );
}
