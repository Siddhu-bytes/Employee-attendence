const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// GET all attendance
router.get('/', async (req, res) => {
  try {
    const filters = {};
    if (req.query.date) filters.date = req.query.date;
    if (req.query.employeeId) filters.employeeId = req.query.employeeId;

    const attendanceRecords = await Attendance.find(filters).populate('employeeId', 'firstName lastName position department').sort({ date: -1 });
    res.json(attendanceRecords);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST log attendance
router.post('/', async (req, res) => {
  const attendance = new Attendance({
    employeeId: req.body.employeeId,
    date: req.body.date,
    status: req.body.status,
    remarks: req.body.remarks
  });

  try {
    const newAttendance = await attendance.save();
    res.status(201).json(newAttendance);
  } catch (err) {
    // Check for duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Attendance already logged for this employee on this date' });
    }
    res.status(400).json({ message: err.message });
  }
});

// PUT update attendance
router.put('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (!attendance) return res.status(404).json({ message: 'Attendance record not found' });

    if (req.body.status) attendance.status = req.body.status;
    if (req.body.remarks) attendance.remarks = req.body.remarks;

    const updatedAttendance = await attendance.save();
    res.json(updatedAttendance);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE attendance
router.delete('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);
    if (!attendance) return res.status(404).json({ message: 'Attendance record not found' });
    
    res.json({ message: 'Attendance record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
