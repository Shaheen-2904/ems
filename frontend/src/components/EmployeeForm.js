import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEmployee } from '../api';
import { Box, TextField, Button, Typography, Paper, Stack, MenuItem } from '@mui/material';
import { useSnackbar } from 'notistack';

export default function EmployeeForm() {
  const [form, setForm] = useState({ name: '', email: '', salary: '', department: '' });
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createEmployee(form);
      enqueueSnackbar('Employee created successfully', { variant: 'success' });
      navigate('/');
    } catch (err) {
      console.error(err);
      enqueueSnackbar('Create failed', { variant: 'error' });
    }
  };

  return (
    <Box sx={{ p: 2, display: 'flex', justifyContent: 'center', bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <Paper sx={{ p: 2, maxWidth: 400, width: '100%', boxShadow: 3 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, textAlign: 'center' }}>
          Add New Employee
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={1.5}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              size="small"
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              size="small"
            />
            <TextField
              fullWidth
              label="Salary"
              name="salary"
              type="number"
              value={form.salary}
              onChange={handleChange}
              required
              size="small"
            />
            <TextField
              select
              fullWidth
              label="Department"
              name="department"
              value={form.department}
              onChange={handleChange}
              required
              size="small"
            >
              <MenuItem value="Computer">Computer</MenuItem>
              <MenuItem value="Medical">Medical</MenuItem>
            </TextField>

            <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ mt: 1 }}>
              <Button variant="outlined" color="secondary" size="small" onClick={() => navigate('/')}>
                Cancel
              </Button>
              <Button variant="contained" type="submit" size="small">
                Create
              </Button>
            </Stack>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
