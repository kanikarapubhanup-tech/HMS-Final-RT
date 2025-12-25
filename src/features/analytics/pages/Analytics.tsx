import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, DollarSign, Calendar, Activity, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

const dataPatientFlow = [
    { name: "Mon", patients: 145 },
    { name: "Tue", patients: 230 },
    { name: "Wed", patients: 185 },
    { name: "Thu", patients: 278 },
    { name: "Fri", patients: 195 },
    { name: "Sat", patients: 240 },
    { name: "Sun", patients: 130 },
];

const dataRevenue = [
    { name: "Jan", revenue: 45000, expenses: 32000 },
    { name: "Feb", revenue: 52000, expenses: 34000 },
    { name: "Mar", revenue: 48000, expenses: 31000 },
    { name: "Apr", revenue: 61000, expenses: 38000 },
    { name: "May", revenue: 55000, expenses: 36000 },
    { name: "Jun", revenue: 67000, expenses: 41000 },
];

const dataDepartments = [
    { name: "Cardiology", value: 35 },
    { name: "Orthopedics", value: 25 },
    { name: "Neurology", value: 15 },
    { name: "Pediatrics", value: 15 },
    { name: "Others", value: 10 },
];

const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#64748b"];

const KPI_DATA = [
    {
        title: "Total Patients",
        value: "1,245",
        change: "+12.5%",
        trend: "up",
        icon: Users,
        color: "text-blue-600",
        bg: "bg-blue-50",
    },
    {
        title: "Total Revenue",
        value: "$67,450",
        change: "+8.2%",
        trend: "up",
        icon: DollarSign,
        color: "text-green-600",
        bg: "bg-green-50",
    },
    {
        title: "Appointments",
        value: "354",
        change: "-2.4%",
        trend: "down",
        icon: Calendar,
        color: "text-purple-600",
        bg: "bg-purple-50",
    },
    {
        title: "Patient Satisfaction",
        value: "4.8/5",
        change: "+0.3",
        trend: "up",
        icon: Activity,
        color: "text-amber-600",
        bg: "bg-amber-50",
    },
];

const RECENT_ACTIVITY = [
    {
        id: 1,
        title: "New Patient Registration",
        description: "Sarah Johnson registered as a new patient.",
        time: "10 mins ago",
        type: "registration"
    },
    {
        id: 2,
        title: "Emergency Surgery Completed",
        description: "Dr. Smith successfully completed appendectomy.",
        time: "1 hour ago",
        type: "medical"
    },
    {
        id: 3,
        title: "Inventory Alert",
        description: "Low stock warning for Paracetamol 500mg.",
        time: "2 hours ago",
        type: "system"
    },
    {
        id: 4,
        title: "Billing Generated",
        description: "Invoice #INV-2024-001 generated for $1,200.",
        time: "3 hours ago",
        type: "billing"
    }
];

const Analytics = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Analytics Dashboard</h1>
                    <p className="text-slate-500">Real-time insights and performance metrics.</p>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {KPI_DATA.map((kpi, index) => (
                    <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">{kpi.title}</p>
                                    <h3 className="text-2xl font-bold text-slate-900 mt-2">{kpi.value}</h3>
                                </div>
                                <div className={`p-3 rounded-xl ${kpi.bg}`}>
                                    <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-sm">
                                {kpi.trend === "up" ? (
                                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                                )}
                                <span className={kpi.trend === "up" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                                    {kpi.change}
                                </span>
                                <span className="text-slate-400 ml-2">vs last month</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Charts Section 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-sm col-span-1 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Hospital Revenue Overview</CardTitle>
                        <CardDescription>Monthly revenue vs expenses analysis</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataRevenue}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} prefix="$" />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend />
                                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue" />
                                <Bar dataKey="expenses" fill="#94a3b8" radius={[4, 4, 0, 0]} name="Expenses" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Section 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="border-0 shadow-sm lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Patient Flow</CardTitle>
                        <CardDescription>Weekly patient visit trends</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={dataPatientFlow}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="patients"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    dot={{ fill: '#10b981', r: 4, strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                    <CardHeader>
                        <CardTitle>Departments</CardTitle>
                        <CardDescription>Patient distribution</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={dataDepartments}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {dataDepartments.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card className="border-0 shadow-sm">
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest updates from across the hospital</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-8">
                        {RECENT_ACTIVITY.map((activity) => (
                            <div key={activity.id} className="flex items-start">
                                <div className="min-w-[40px] h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 mr-4">
                                    <Clock className="h-5 w-5 text-slate-500" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-slate-900 leading-none">{activity.title}</p>
                                        <span className="text-xs text-slate-400">{activity.time}</span>
                                    </div>
                                    <p className="text-sm text-slate-500">{activity.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Analytics;
