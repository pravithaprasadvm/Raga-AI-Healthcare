import { useState } from 'react';
import { LayoutGrid, List as ListIcon, Filter, Plus } from 'lucide-react';
import styles from './Patients.module.css';

// Mock Data
type PatientStatus = 'stable' | 'observation' | 'critical';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  diagnosis: string;
  status: PatientStatus;
  hr: number; // Heart Rate
  bp: string; // Blood Pressure
  avatar: string;
}

const mockPatients: Patient[] = [
  { id: '1', name: 'Eleanor Pena', age: 42, gender: 'F', diagnosis: 'Cardiac Arrhythmia', status: 'observation', hr: 88, bp: '130/85', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Cody Fisher', age: 28, gender: 'M', diagnosis: 'Appendicitis Post-Op', status: 'stable', hr: 72, bp: '120/80', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Esther Howard', age: 65, gender: 'F', diagnosis: 'Acute Respiratory Distress', status: 'critical', hr: 115, bp: '150/95', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Robert Fox', age: 51, gender: 'M', diagnosis: 'Type 2 Diabetes', status: 'stable', hr: 68, bp: '118/78', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', name: 'Jane Cooper', age: 34, gender: 'F', diagnosis: 'Pneumonia', status: 'observation', hr: 95, bp: '125/82', avatar: 'https://i.pravatar.cc/150?u=5' },
];

export default function Patients() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <div className={`${styles.patientsContainer} animate-fade-in`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Patient Directory</h1>
        <div className={styles.actions}>
          <button className="glass-panel" style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--surface-1)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <Filter size={16} />
            <span>Filter</span>
          </button>
          
          <div className={styles.viewToggle}>
            <button 
              className={`${styles.toggleBtn} ${view === 'grid' ? styles.active : ''}`}
              onClick={() => setView('grid')}
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              className={`${styles.toggleBtn} ${view === 'list' ? styles.active : ''}`}
              onClick={() => setView('list')}
            >
              <ListIcon size={18} />
            </button>
          </div>

          <button style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600 }}>
            <Plus size={18} />
            <span>New Patient</span>
          </button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className={styles.grid}>
          {mockPatients.map(p => (
            <div key={p.id} className={`glass-panel ${styles.patientCard}`}>
              <div className={styles.cardTop}>
                <div className={styles.patientInfo}>
                  <img src={p.avatar} alt={p.name} className={styles.patientAvatar} />
                  <div>
                    <div className={styles.patientName}>{p.name}</div>
                    <div className={styles.patientDetails}>{p.age} yrs • {p.gender}</div>
                  </div>
                </div>
                <span className={`${styles.statusBadge} ${styles['status-' + p.status]}`}>
                  {p.status}
                </span>
              </div>
              
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                {p.diagnosis}
              </div>

              <div className={styles.cardVitals}>
                <div className={styles.vital}>
                  <span className={styles.vitalLabel}>Heart Rate</span>
                  <span className={styles.vitalValue}>{p.hr} bpm</span>
                </div>
                <div className={styles.vital}>
                  <span className={styles.vitalLabel}>Blood Pressure</span>
                  <span className={styles.vitalValue}>{p.bp} mmHg</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.list}>
          <div className={styles.listHeader}>
            <div>Patient Name</div>
            <div>Diagnosis</div>
            <div>Status</div>
            <div>Vitals (HR / BP)</div>
          </div>
          {mockPatients.map(p => (
            <div key={p.id} className={`glass-panel ${styles.listItem}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src={p.avatar} alt={p.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{p.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.age} yrs • ID: {p.id}</div>
                </div>
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                {p.diagnosis}
              </div>
              <div>
                 <span className={`${styles.statusBadge} ${styles['status-' + p.status]}`}>
                  {p.status}
                </span>
              </div>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>
                {p.hr} bpm <span style={{ color: 'var(--text-muted)', margin: '0 4px' }}>|</span> {p.bp}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
