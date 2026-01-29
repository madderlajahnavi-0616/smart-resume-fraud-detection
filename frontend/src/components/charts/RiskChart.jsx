import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', fraud: 30, legitimate: 70 },
    { name: 'Feb', fraud: 25, legitimate: 75 },
    { name: 'Mar', fraud: 45, legitimate: 55 },
    { name: 'Apr', fraud: 35, legitimate: 65 },
    { name: 'May', fraud: 55, legitimate: 45 },
    { name: 'Jun', fraud: 40, legitimate: 60 },
];

const RiskChart = () => {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorLegit" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2E2E3A" vertical={false} />
                    <XAxis dataKey="name" stroke="#94A3B8" tickLine={false} axisLine={false} />
                    <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1A1A23', border: '1px solid #2E2E3A', borderRadius: '8px' }}
                        itemStyle={{ color: '#E2E8F0' }}
                    />
                    <Area type="monotone" dataKey="fraud" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorFraud)" name="Fraud Risk" />
                    <Area type="monotone" dataKey="legitimate" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorLegit)" name="Legitimate" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RiskChart;
