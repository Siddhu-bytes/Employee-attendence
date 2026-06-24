import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchData();
  }, [date]);

  const fetchData = async () => {
    try {
      const empRes = await axios.get('http://localhost:5000/api/employees');
      const attRes = await axios.get(`http://localhost:5000/api/attendance?date=${date}`);
      setEmployees(empRes.data);
      setAttendance(attRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getAttendanceStatus = (empId) => {
    const record = attendance.find(a => a.employeeId && a.employeeId._id === empId);
    return record ? record.status : 'Not Marked';
  };

  const getAttendanceId = (empId) => {
    const record = attendance.find(a => a.employeeId && a.employeeId._id === empId);
    return record ? record._id : null;
  };

  const handleMarkAttendance = async (empId, status) => {
    const recordId = getAttendanceId(empId);
    try {
      if (recordId) {
        // Update existing
        await axios.put(`http://localhost:5000/api/attendance/${recordId}`, { status });
      } else {
        // Create new
        await axios.post('http://localhost:5000/api/attendance', {
          employeeId: empId,
          date,
          status
        });
      }
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="flex-between mb-8">
        <h1>Attendance Tracking</h1>
        <input 
          type="date" 
          className="form-control" 
          style={{ width: 'auto', background: 'rgba(255,255,255,0.1)' }}
          value={date} 
          onChange={e => setDate(e.target.value)} 
        />
      </div>

      <div className="glass-panel table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Current Status</th>
              <th>Mark Attendance</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => {
              const currentStatus = getAttendanceStatus(emp._id);
              
              let badgeClass = 'badge';
              if (currentStatus === 'Present') badgeClass += ' badge-present';
              else if (currentStatus === 'Absent') badgeClass += ' badge-absent';
              else if (currentStatus === 'Half-Day') badgeClass += ' badge-half-day';
              else if (currentStatus === 'On-Leave') badgeClass += ' badge-on-leave';
              else badgeClass += ' badge';

              return (
                <tr key={emp._id}>
                  <td>{emp.firstName} {emp.lastName}</td>
                  <td>{emp.department}</td>
                  <td>
                    <span className={badgeClass}>{currentStatus}</span>
                  </td>
                  <td>
                    <select 
                      className="form-control" 
                      style={{ padding: '8px', background: 'rgba(0,0,0,0.3)', width: '150px' }}
                      value={currentStatus === 'Not Marked' ? '' : currentStatus}
                      onChange={(e) => handleMarkAttendance(emp._id, e.target.value)}
                    >
                      <option value="" disabled>Select Status</option>
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Half-Day">Half-Day</option>
                      <option value="On-Leave">On-Leave</option>
                    </select>
                  </td>
                </tr>
              );
            })}
            {employees.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No employees found to mark attendance.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
