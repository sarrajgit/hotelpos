import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from 'recharts';
import { Card, CardContent, Typography } from '@mui/material';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 200 },
  { name: 'Apr', value: 200 },
  { name: 'Apr', value: 800 },
  { name: 'Apr', value: 200 },
  { name: 'Apr', value: 200 },

];

export default function Chart() {
  return (
    <Card sx={{ Width: '70%', mt: 4 }} style={{backgroundColor:'#2b2b2b'}}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Revenue
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#1976d2" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
 