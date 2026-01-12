import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from "recharts";

// Données fictives
const dailyValidations = [
  { day: "Lun", validations: 120 },
  { day: "Mar", validations: 98 },
  { day: "Mer", validations: 150 },
  { day: "Jeu", validations: 170 },
  { day: "Ven", validations: 200 },
  { day: "Sam", validations: 90 },
  { day: "Dim", validations: 60 },
];

const weeklyComparison = [
  { week: "S-2", validations: 800 },
  { week: "S-1", validations: 950 },
  { week: "Semaine", validations: 1100 },
];

const busLines = [
  { line: "BUS-12", validations: 320 },
  { line: "BUS-08", validations: 210 },
  { line: "BUS-05", validations: 180 },
  { line: "BUS-03", validations: 90 },
];

const Statistics: React.FC = () => (
  <div className="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl font-bold tracking-tight">Statistiques avancées</CardTitle>
        <p className="text-muted-foreground">
          Analysez l’utilisation du système et visualisez les tendances clés.
        </p>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Nombre moyen de validations/jour */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Validations par jour</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyValidations}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="validations" fill="#2563eb" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        {/* Comparaison semaine/mois */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Comparaison hebdomadaire</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyComparison}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="validations" stroke="#16a34a" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        {/* Vue par ligne de bus */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Validations par ligne de bus</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={busLines} layout="vertical">
                <XAxis type="number" />
                <YAxis dataKey="line" type="category" />
                <Tooltip />
                <Bar dataKey="validations" fill="#f59e42" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default Statistics;
