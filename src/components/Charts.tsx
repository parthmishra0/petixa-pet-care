'use client';

import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type Point = { name: string; value: number };

const RED = '#DC2626';
const INK = '#111827';
const GRAY = '#9CA3AF';
const GREEN = '#16A34A';
const PALETTE = [RED, INK, GRAY, GREEN, '#7F1D1D', '#F87171'];

const inrShort = (n: number) => (n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(1)}k` : `₹${n}`);

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-5">
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      <div className="h-64">{children}</div>
    </div>
  );
}

export default function Charts({
  daily,
  revenueByCity,
  byStatus,
  revenueByCategory,
}: {
  daily: Array<{ name: string; bookings: number; revenue: number }>;
  revenueByCity: Point[];
  byStatus: Point[];
  revenueByCategory: Point[];
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card title="Bookings, last 14 days">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={daily} margin={{ left: -20, right: 8, top: 4 }}>
            <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Line type="monotone" dataKey="bookings" stroke={RED} strokeWidth={3} dot={{ r: 3, fill: RED }} name="Bookings" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Revenue collected, last 14 days">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={daily} margin={{ left: -10, right: 8, top: 4 }}>
            <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={inrShort} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => inrShort(Number(v))} />
            <Bar dataKey="revenue" fill={RED} radius={[4, 4, 0, 0]} name="Revenue" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Revenue by city">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueByCity} layout="vertical" margin={{ left: 20, right: 16 }}>
            <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
            <XAxis type="number" tickFormatter={inrShort} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={80} />
            <Tooltip formatter={(v) => inrShort(Number(v))} />
            <Bar dataKey="value" fill={INK} radius={[0, 4, 4, 0]} name="Revenue" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Bookings by status">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={50} outerRadius={88} paddingAngle={2}>
              {byStatus.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
            </Pie>
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </Card>
      <div className="lg:col-span-2">
        <Card title="Revenue by service category">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByCategory} margin={{ left: -10, right: 8 }}>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={inrShort} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => inrShort(Number(v))} />
              <Bar dataKey="value" name="Revenue" radius={[4, 4, 0, 0]}>
                {revenueByCategory.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
