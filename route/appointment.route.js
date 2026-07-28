const express = require('express');
const router = express.Router();
const Appointment=require('../models/appointment')

router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name')   
      .populate('doctor', 'name');   
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { patient, doctor, date, time, reason } = req.body;

    if (!patient || !doctor || !date || !time || !reason) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    let appointment = new Appointment({ patient, doctor, date, time, reason });
    appointment = await appointment.save();

    appointment = await Appointment.findById(appointment._id)
      .populate('patient', 'name')
      .populate('doctor', 'name');

    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { patient, doctor, date, time, reason } = req.body;

    if (!patient || !doctor || !date || !time || !reason) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    let appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { patient, doctor, date, time, reason },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    appointment = await appointment
      .populate('patient', 'name')
      .populate('doctor', 'name')

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json({ message: 'Appointment deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
