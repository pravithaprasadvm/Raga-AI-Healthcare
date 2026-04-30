import { Users, Activity, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import styles from './Dashboard.module.css';

const data = [
  { time: '08:00', patients: 12 },
  { time: '10:00', patients: 28 },
  { time: '12:00', patients: 45 },
  { time: '14:00', patients: 52 },
  { time: '16:00', patients: 38 },
  { time: '18:00', patients: 24 },
];

export default function Dashboard() {
  const kpis = [
    { title: 'Active Patients', value: '1,248', trend: '+12.5%', isUp: true, icon: Users, color: 'var(--primary)' },
    { title: 'Critical Alerts', value: '4', trend: '-2', isUp: false, icon: AlertTriangle, color: 'var(--danger)' },
    { title: 'Avg Wait Time', value: '14m', trend: '-3m', isUp: false, icon: Activity, color: 'var(--success)' },
  ];

  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      <div className={styles.kpiGrid}>
        {kpis.map((kpi, idx) => (
          <div 
            key={idx} 
            className={`glass-panel ${styles.kpiCard}`}
            style={{ '--accent-color': kpi.color } as any}
          >
            <div className={styles.kpiHeader}>
              <span>{kpi.title}</span>
              <div className={styles.iconWrapper} style={{ color: kpi.color }}>
                <kpi.icon size={24} />
              </div>
            </div>
            
            <div className={styles.kpiValue}>{kpi.value}</div>
            
            <div className={`${styles.kpiTrend} ${kpi.isUp ? styles.trendUp : styles.trendDown}`}>
              {kpi.isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{kpi.trend} from yesterday</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.chartsSection}>
        <div className={`glass-panel ${styles.chartCard}`}>
          <div className={styles.chartTitle}>Patient Traffic Today</div>
          <div style={{ flex: 1, width: '100%', height: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-1)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Area type="monotone" dataKey="patients" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorPatients)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`glass-panel ${styles.chartCard}`}>
          <div className={styles.chartTitle}>Recent Activity</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)' }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 500 }}>Patient Vitals Updated</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Dr. Smith • 2 mins ago</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
