import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEmployee, updateEmployee } from '../api';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useSnackbar } from 'notistack';

export default function EmployeeEdit() {
  const { id } = useParams();
  const [form, setForm] = useState({ name: '', email: '', salary: '' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await getEmployee(id);
        setForm(res.data);
      } catch (err) {
        console.error(err);
        enqueueSnackbar('Failed to load employee', { variant: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id, enqueueSnackbar]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEmployee(id, form);
      enqueueSnackbar('Employee updated successfully', { variant: 'success' });
      navigate('/');
    } catch (err) {
      console.error(err);
      enqueueSnackbar('Update failed', { variant: 'error' });
    }
  };

  if (loading) return <Typography sx={{ p: 3 }}>Loading...</Typography>;

  return (
    <Box sx={{ p: 3, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Edit Employee</Typography>
      <form onSubmit={handleSubmit}>
        <TextField fullWidth label="Name" name="name" value={form.name} onChange={handleChange} required sx={{ mb: 2 }} />
        <TextField fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} required sx={{ mb: 2 }} />
        <TextField fullWidth label="Salary" name="salary" type="number" value={form.salary} onChange={handleChange} required sx={{ mb: 2 }} />
        <Button variant="contained" type="submit">Save</Button>
      </form>
    </Box>
  );
}
