import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees, deleteEmployee } from '../api';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Button, IconButton, Typography, Paper, TextField, InputAdornment } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import { useSnackbar } from 'notistack';

export default function Employees() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await getEmployees();
      const data = res.data.content.map((e) => ({ ...e, id: e.id }));
      setRows(data);
    } catch (e) {
      console.error(e);
      enqueueSnackbar('Failed to fetch employees', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await deleteEmployee(id);
      enqueueSnackbar('Deleted successfully', { variant: 'success' });
      fetch();
    } catch (e) {
      console.error(e);
      enqueueSnackbar('Delete failed', { variant: 'error' });
    }
  };

  const filteredRows = rows.filter(
    (row) =>
      row.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = useMemo(() => [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'email', headerName: 'Email', width: 250 },
    { field: 'salary', headerName: 'Salary', width: 140, type: 'number' },
    {
      field: 'actions', headerName: 'Actions', width: 150, sortable: false,
      renderCell: (params) => (
        <Box>
          <IconButton color="primary" onClick={() => navigate(`/edit/${params.row.id}`)}><EditIcon /></IconButton>
          <IconButton color="error" onClick={() => handleDelete(params.row.id)}><DeleteIcon /></IconButton>
        </Box>
      )
    }
  ], [navigate]);

  return (
    <Box sx={{ p: 4, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <Paper sx={{ p: 3, mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 3 }}>
        <Typography variant="h5" fontWeight="bold">Employee Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/add')}>
          Add Employee
        </Button>
      </Paper>

      <Paper sx={{ p: 2, mb: 2, boxShadow: 2 }}>
        <TextField
          fullWidth
          placeholder="Search by name or email"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            )
          }}
        />
      </Paper>

      <Paper sx={{ height: 500, p: 2, boxShadow: 2 }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5, 10, 20]}
          loading={loading}
          disableSelectionOnClick
          sx={{
            '& .MuiDataGrid-row:hover': {
              backgroundColor: 'rgba(25,118,210,0.08)',
            },
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#1976d2',
              color: '#fff',
              fontSize: 16
            }
          }}
        />
      </Paper>
    </Box>
  );
}
