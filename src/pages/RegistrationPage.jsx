import React, { useState, useEffect } from 'react';
import { Paper, Typography, TextField, Button, Table, TableBody, TableCell, TableHead, TableRow, Select, MenuItem, Box } from '@mui/material';
import axiosClient from '../api/axiosClient';

const RegistrationPage = () => {
  const [day, setDay] = useState(2);
  const [classes, setClasses] = useState([]);
  const [reg, setReg] = useState({ studentId: '', classId: '' });

  const loadClasses = async () => {
    const res = await axiosClient.get(`/classes?day=${day}`);
    setClasses(res.data);
  };

  useEffect(() => { loadClasses(); }, [day]);

  const handleRegister = async () => {
    try {
      const res = await axiosClient.post(`/classes/${reg.classId}/register?studentId=${reg.studentId}`);
      alert(res.data);
    } catch (err: any) {
      alert(err.response?.data || "Lỗi hệ thống");
    }
  };

  return (
    <Box p={3}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">Đăng ký lớp học</Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <TextField label="ID Học sinh" size="small" onChange={e => setReg({...reg, studentId: e.target.value})} />
          <TextField label="ID Lớp học" size="small" onChange={e => setReg({...reg, classId: e.target.value})} />
          <Button variant="contained" onClick={handleRegister}>Đăng ký ngay</Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Lịch học thứ {day}</Typography>
        <Select value={day} onChange={e => setDay(Number(e.target.value))} sx={{ mb: 2 }}>
          {[2, 3, 4, 5, 6, 7].map(d => <MenuItem key={d} value={d}>Thứ {d}</MenuItem>)}
        </Select>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Tên lớp</TableCell>
              <TableCell>Khung giờ</TableCell>
              <TableCell>Giáo viên</TableCell>
              <TableCell>Sĩ số tối đa</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {classes.map((c: any) => (
              <TableRow key={c.id}>
                <TableCell>{c.id}</TableCell>
                <TableCell>{c.name}</TableCell>
                <TableCell>{c.timeSlot}</TableCell>
                <TableCell>{c.teacherName}</TableCell>
                <TableCell>{c.maxStudents}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default RegistrationPage;