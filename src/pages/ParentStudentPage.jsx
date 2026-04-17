import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Box, Grid } from '@mui/material';
import axiosClient from '../api/axiosClient';

const ParentStudentPage = () => {
  const [parent, setParent] = useState({ name: '', phone: '', email: '' });
  const [student, setStudent] = useState({ name: '', dob: '', gender: '', currentGrade: '' });
  const [parentId, setParentId] = useState(null);

  const handleCreateParent = async () => {
    try {
      const res = await axiosClient.post('/parents', parent);
      setParentId(res.data.id);
      alert('Thành công! ID Phụ huynh: ' + res.data.id);
    } catch (err) {
      alert('Lỗi: Kiểm tra lại kết nối Backend');
    }
  };

  const handleCreateStudent = async () => {
    if (!parentId) return alert('Hãy tạo phụ huynh trước!');
    try {
      await axiosClient.post(`/students?parentId=${parentId}`, student);
      alert('Tạo học sinh thành công!');
    } catch (err) {
      alert('Lỗi khi tạo học sinh');
    }
  };

  return (
    <Box p={3}>
      <Grid container spacing={3}>
        {/* Cột Phụ Huynh */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" color="primary" gutterBottom>1. Nhập thông tin Phụ huynh</Typography>
            <TextField label="Họ tên" fullWidth margin="normal" 
              onChange={e => setParent({...parent, name: e.target.value})} />
            <TextField label="Số điện thoại" fullWidth margin="normal" 
              onChange={e => setParent({...parent, phone: e.target.value})} />
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleCreateParent}>
              Lưu Phụ Huynh
            </Button>
          </Paper>
        </Grid>

        {/* Cột Học Sinh */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" color="secondary" gutterBottom>2. Nhập thông tin Học sinh</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Đang gắn với Parent ID: {parentId || 'Chưa có'}</Typography>
            <TextField label="Tên học sinh" fullWidth margin="normal" 
              onChange={e => setStudent({...student, name: e.target.value})} />
            <TextField label="Ngày sinh" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} 
              onChange={e => setStudent({...student, dob: e.target.value})} />
            <Button variant="outlined" color="secondary" fullWidth sx={{ mt: 2 }} onClick={handleCreateStudent}>
              Lưu Học Sinh
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ParentStudentPage;