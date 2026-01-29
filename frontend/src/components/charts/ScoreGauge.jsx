import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const ScoreGauge = ({ score }) => {
    // Score is 0-100. We map it to a partial pie chart.
    const data = [
        { name: "Score", value: score },
        { name: "Remaining", value: 100 - score },
    ];

    const getColor = (s) => {
        if (s > 70) return "#EF4444"; // Red
        if (s > 40) return "#F59E0B"; // Amber
        return "#10B981"; // Emerald
    };

    const color = getColor(score);

    return (
        <div className="relative h-[200px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        <Cell key="score" fill={color} cornerRadius={10} />
                        <Cell key="remaining" fill="#2E2E3A" cornerRadius={10} />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/3 text-center">
                <p className="text-4xl font-bold text-white">{score}</p>
                <p className="text-xs text-dark-muted font-medium uppercase tracking-wider mt-1">Fraud Score</p>
            </div>
        </div>
    );
};

export default ScoreGauge;
