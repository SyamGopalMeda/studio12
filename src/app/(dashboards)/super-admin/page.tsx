'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { School, Users, FileText, BarChart as BarChartIcon } from 'lucide-react';
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Client, Exam, User } from '@/lib/types';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';

const chartConfig = {
  clients: {
    label: 'New Clients',
    color: 'hsl(var(--chart-1))',
    icon: BarChartIcon,
  },
} satisfies ChartConfig;

export default function SuperAdminDashboard() {
  const [clients, setClients] = useState<Client[]>([]);
  const [clientGrowthData, setClientGrowthData] = useState<any[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [activeExams, setActiveExams] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [clientsSnapshot, clientGrowthSnapshot, examsSnapshot, tutorsSnapshot, studentsSnapshot] = await Promise.all([
          getDocs(collection(db, 'clients')),
          getDoc(doc(db, 'analytics', 'clientGrowth')),
          getDocs(collection(db, 'exams')),
          getDocs(collection(db, 'tutors')),
          getDocs(collection(db, 'students')),
        ]);

        const clientsData = clientsSnapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as Client)
        );
        setClients(clientsData);

        if (clientGrowthSnapshot.exists()) {
          setClientGrowthData(clientGrowthSnapshot.data().data);
        }

        const examsData = examsSnapshot.docs.map(
          (doc) => doc.data() as Exam
        );
        setActiveExams(examsData.filter(e => e.status === 'ongoing' || e.status === 'published').length);

        setTotalUsers(tutorsSnapshot.size + studentsSnapshot.size);

      } catch (error) {
        console.error("Error fetching super admin data: ", error);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Super Admin Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <School className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clients.length}</div>
            <p className="text-xs text-muted-foreground">
              +2 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              Across all clients
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Exams Globally
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeExams}</div>
            <p className="text-xs text-muted-foreground">
              Ongoing or published
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Client Growth</CardTitle>
            <CardDescription>New clients per month</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={clientGrowthData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="clients"
                  fill="var(--color-clients)"
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Client Management</CardTitle>
            <CardDescription>
              Overview of all clients on the platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Since</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.length > 0 ? (
                  clients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">
                        {client.name}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            client.status === 'active' ? 'default' : 'secondary'
                          }
                          className={
                            client.status === 'active'
                              ? 'bg-green-500/20 text-green-700'
                              : ''
                          }
                        >
                          {client.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {client.maxLicences.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        {new Date(client.contractEndDate).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">
                      No clients found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
