
import React from 'react'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const Salescard = ({ data }) => {

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const chartData = data.map((sale, index) => ({
        day: days[index],
        sales: sale,
    }));

    return (
        <div className="w-full rounded-2xl bg-white p-6 shadow-md">

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold">
                        Sales Summary
                    </h2>

                    <p className="mt-1 text-2xl font-medium">
                        ₹42650
                    </p>
                </div>

                <span className="text-sm text-slate-600">
                    Last 7 Days
                </span>
            </div>

            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="#16a34a"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

        </div>
    )
}

export default Salescard
