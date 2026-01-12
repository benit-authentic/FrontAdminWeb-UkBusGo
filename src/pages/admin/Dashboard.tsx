import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  CreditCard, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  Bus,
  Wallet
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Données fictives pour la démonstration
const salesData = [
  { name: "Lun", ventes: 145, validations: 132 },
  { name: "Mar", ventes: 178, validations: 165 },
  { name: "Mer", ventes: 203, validations: 198 },
  { name: "Jeu", ventes: 167, validations: 159 },
  { name: "Ven", ventes: 224, validations: 210 },
  { name: "Sam", ventes: 89, validations: 82 },
  { name: "Dim", ventes: 76, validations: 71 },
];

const hourlyData = [
  { heure: "6h", validations: 12 },
  { heure: "7h", validations: 45 },
  { heure: "8h", validations: 78 },
  { heure: "9h", validations: 23 },
  { heure: "10h", validations: 15 },
  { heure: "11h", validations: 34 },
  { heure: "12h", validations: 67 },
  { heure: "13h", validations: 56 },
  { heure: "14h", validations: 89 },
  { heure: "15h", validations: 92 },
  { heure: "16h", validations: 67 },
  { heure: "17h", validations: 45 },
  { heure: "18h", validations: 23 },
];

const paymentMethodsData = [
  { name: "Flooz", value: 65, color: "hsl(var(--primary))" },
  { name: "Mixx", value: 35, color: "hsl(var(--financial))" },
];

const recentTransactions = [
  { id: "T001", student: "Marie Kouassi", amount: "300 F", method: "Flooz", time: "Il y a 2 min" },
  { id: "T002", student: "Jean Diabré", amount: "450 F", method: "Mixx", time: "Il y a 5 min" },
  { id: "T003", student: "Fatou Traoré", amount: "600 F", method: "Flooz", time: "Il y a 8 min" },
  { id: "T004", student: "Kofi Asante", amount: "300 F", method: "Flooz", time: "Il y a 12 min" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble du système de tickets numériques
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Étudiants Enregistrés"
          value="2,847"
          description="Total des comptes actifs"
          icon={Users}
          trend={{ value: 12, label: "ce mois" }}
          variant="default"
        />
        <StatCard
          title="Tickets Vendus Aujourd'hui"
          value="142"
          description="Ventes en cours"
          icon={CreditCard}
          trend={{ value: 8, label: "vs hier" }}
          variant="success"
        />
        <StatCard
          title="Revenus du Jour"
          value="21,300 F"
          description="Total des transactions"
          icon={Wallet}
          trend={{ value: 15, label: "vs hier" }}
          variant="financial"
        />
        <StatCard
          title="Validations du Jour"
          value="128"
          description="Trajets effectués"
          icon={CheckCircle}
          trend={{ value: -3, label: "vs hier" }}
          variant="default"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Sales Chart */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Évolution des Ventes</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="ventes"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="validations"
                  stackId="1"
                  stroke="hsl(var(--financial))"
                  fill="hsl(var(--financial))"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Méthodes de Paiement</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={paymentMethodsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentMethodsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Hourly Traffic */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Heures de Pointe</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="heure" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="validations" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Transactions Récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{transaction.student}</p>
                    <p className="text-xs text-muted-foreground">{transaction.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{transaction.amount}</p>
                    <p className="text-xs text-muted-foreground">{transaction.method}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            Alertes et Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-warning/10 rounded-lg">
              <Clock className="w-4 h-4 text-warning" />
              <div>
                <p className="text-sm font-medium">Validation suspecte détectée</p>
                <p className="text-xs text-muted-foreground">
                  L'étudiant Jean Diabré a validé 3 tickets en 2 minutes - Chauffeur: Pierre Koné
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-info/10 rounded-lg">
              <Bus className="w-4 h-4 text-info" />
              <div>
                <p className="text-sm font-medium">Nouveau chauffeur enregistré</p>
                <p className="text-xs text-muted-foreground">
                  Amadou Sanogo a rejoint la plateforme - En attente de validation
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}