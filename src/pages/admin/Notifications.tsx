import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Données fictives pour la démonstration
const notifications = [
  {
    id: 1,
    title: "Nouvelle validation suspecte",
    description: "Validation trop rapprochée détectée pour l'étudiant Marie Kouassi.",
    date: "2025-07-07 08:15",
    type: "alerte",
  },
  {
    id: 2,
    title: "Chauffeur désactivé",
    description: "Le compte du chauffeur Fatou Ndiaye a été désactivé.",
    date: "2025-07-06 17:40",
    type: "info",
  },
  {
    id: 3,
    title: "Nouveau mode de paiement ajouté",
    description: "Le mode de paiement 'Mixx' est maintenant disponible.",
    date: "2025-07-05 10:22",
    type: "info",
  },
];

const typeToVariant = (type: string) => {
  switch (type) {
    case "alerte":
      return "destructive";
    case "info":
    default:
      return "secondary";
  }
};

const Notifications: React.FC = () => (
  <div className="space-y-6">
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl font-bold tracking-tight">Notifications</CardTitle>
        <p className="text-muted-foreground">Toutes les notifications importantes du système.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {notifications.length === 0 && (
          <div className="text-center text-muted-foreground">Aucune notification.</div>
        )}
        {notifications.map(n => (
          <div key={n.id} className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b last:border-b-0 py-2">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant={typeToVariant(n.type)}>{n.type === "alerte" ? "Alerte" : "Info"}</Badge>
                <span className="font-semibold">{n.title}</span>
              </div>
              <div className="text-sm text-muted-foreground">{n.description}</div>
            </div>
            <div className="text-xs text-muted-foreground whitespace-nowrap">{n.date}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  </div>
);

export default Notifications;
