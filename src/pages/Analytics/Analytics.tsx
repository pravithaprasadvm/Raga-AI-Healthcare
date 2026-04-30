import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { TrendingUp, Users, Clock, Activity } from 'lucide-react';
import styles from './Analytics.module.css';

const departmentData = [
  { name: 'Cardiology', patients: 145 },
  { name: 'Neurology', patients: 85 },
  { name: 'Pediatrics', patients: 210 },
  { name: 'Orthopedics', patients: 120 },
  { name: 'Emergency', patients: 340 },
];

const intakeData = [
  { day: 'Mon', intake: 120, discharged: 90 },
  { day: 'Tue', intake: 140, discharged: 110 },
  { day: 'Wed', intake: 150, discharged: 130 },
  { day: 'Thu', intake: 110, discharged: 125 },
  { day: 'Fri', intake: 180, discharged: 140 },
  { day: 'Sat', intake: 220, discharged: 180 },
  { day: 'Sun', intake: 190, discharged: 175 },
];

const resourceUtilization = [
  { name: 'ICU Beds', value: 85 },
  { name: 'Gen Wards', value: 65 },
  { name: 'Surgery', value: 45 },
];

const COLORS = ['var(--primary)', 'var(--secondary)', 'var(--warning)'];

export default function Analytics() {
  return (
    <div className={`${styles.analyticsContainer} animate-fade-in`}>
      <div className={styles.header}>
        <h1 className={styles.title}>System Analytics</h1>
        <p className={styles.subtitle}>Comprehensive overview of hospital resources and patient flows.</p>
      </div>

      <div className={styles.metricsGrid}>
        <div className={`glass-panel ${styles.metricCard}`}>
          <div className={styles.metricHeader}>
            <span>Weekly Patient Intake</span>
            <Users size={18} color="var(--primary)" />
          </div>
          <div className={styles.metricValue}>1,110</div>
          <div style={{ fontSize: '13px', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> +8.4% from last week
          </div>
        </div>
        
        <div className={`glass-panel ${styles.metricCard}`}>
          <div className={styles.metricHeader}>
            <span>Avg Readmission Rate</span>
            <Activity size={18} color="var(--secondary)" />
          </div>
          <div className={styles.metricValue}>4.2%</div>
          <div style={{ fontSize: '13px', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> -1.2% from last month
          </div>
        </div>

        <div className={`glass-panel ${styles.metricCard}`}>
          <div className={styles.metricHeader}>
            <span>Avg ER Wait Time</span>
            <Clock size={18} color="var(--warning)" />
          </div>
          <div className={styles.metricValue}>22 min</div>
          <div style={{ fontSize: '13px', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> +3 mins due to volume
          </div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        {/* Intake vs Discharged Line Chart */}
        <div className={`glass-panel ${styles.chartBox}`}>
          <div className={styles.chartTitle}>Patient Flow (Intake vs. Discharged)</div>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={intakeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-1)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="intake" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="discharged" stroke="var(--secondary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Volume Bar Chart */}
        <div className={`glass-panel ${styles.chartBox}`}>
          <div className={styles.chartTitle}>Volume By Department</div>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} width={80} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface-1)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                  cursor={{ fill: 'var(--surface-hover)' }}
                />
                <Bar dataKey="patients" fill="var(--primary)" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resource Utilization Pie Chart */}
        <div className={`glass-panel ${styles.chartBox}`} style={{ gridColumn: '1 / -1', height: '300px', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <div className={styles.chartTitle}>Resource Utilization</div>
             <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Real-time percentage breakdown of active physical resources in the facility.</p>
          </div>
          <div style={{ flex: 1, height: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={resourceUtilization}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {resourceUtilization.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--surface-1)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
