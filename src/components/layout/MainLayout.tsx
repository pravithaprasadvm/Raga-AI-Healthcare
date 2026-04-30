import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import styles from './Layout.module.css';

export default function MainLayout() {
  return (
    <div className={styles.appWrapper}>
      <Sidebar />
      <div className={styles.mainWrapper}>
        <Topbar />
        <main className={styles.contentArea}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
