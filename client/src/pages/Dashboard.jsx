import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, UserCheck, UserX, UserMinus } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0,
    onLeaveToday: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const empRes = await axios.get('http://localhost:5000/api/employees');
      const attRes = await axios.get(`http://localhost:5000/api/attendance?date=${today}`);

      const totalEmployees = empRes.data.length;
      let present = 0;
      let absent = 0;
      let onLeave = 0;

      attRes.data.forEach(record => {
        if (record.status === 'Present') present++;
        else if (record.status === 'Absent') absent++;
        else if (record.status === 'On-Leave') onLeave++;
        else if (record.status === 'Half-Day') present += 0.5;
      });

      setStats({
        totalEmployees,
        presentToday: present,
        absentToday: absent,
        onLeaveToday: onLeave
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div>
      <h1 className="mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-4 mb-8">
        <div className="glass-panel">
          <div className="flex-between mb-4">
            <h3 style={{ color: 'var(--text-muted)' }}>Total Employees</h3>
            <Users size={24} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{stats.totalEmployees}</h2>
        </div>
        
        <div className="glass-panel">
          <div className="flex-between mb-4">
            <h3 style={{ color: 'var(--text-muted)' }}>Present Today</h3>
            <UserCheck size={24} color="var(--success)" />
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{stats.presentToday}</h2>
        </div>
        
        <div className="glass-panel">
          <div className="flex-between mb-4">
            <h3 style={{ color: 'var(--text-muted)' }}>Absent Today</h3>
            <UserX size={24} color="var(--danger)" />
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{stats.absentToday}</h2>
        </div>

        <div className="glass-panel">
          <div className="flex-between mb-4">
            <h3 style={{ color: 'var(--text-muted)' }}>On Leave</h3>
            <UserMinus size={24} color="var(--warning)" />
          </div>
          <h2 style={{ fontSize: '2.5rem' }}>{stats.onLeaveToday}</h2>
        </div>
      </div>
    </div>
  );
}
