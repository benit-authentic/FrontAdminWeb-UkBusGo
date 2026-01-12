import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bus, Shield, BarChart3, Users } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-financial/5">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img src="/logouk.png" alt="UKBusGO" className="h-20 w-auto" />
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-financial to-primary bg-clip-text text-transparent">
            UKBusGO
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Solution complète de gestion des tickets de transport pour étudiants avec interface d'administration avancée
          </p>
          <Link to="/login">
            <Button size="lg" className="gap-2">
              <Shield className="w-5 h-5" />
              Accéder à l'Administration
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                Gestion des Utilisateurs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Interface complète pour gérer les étudiants, chauffeurs et administrateurs avec système de rôles avancé.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 bg-financial/10 rounded-lg flex items-center justify-center">
                  <Bus className="w-5 h-5 text-financial" />
                </div>
                Tickets Numériques
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Système de validation moderne avec support Flooz et Mixx, historique complet des transactions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-success" />
                </div>
                Statistiques Avancées
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Tableaux de bord interactifs avec graphiques en temps réel, analyses de fréquentation et rapports détaillés.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">2,847</div>
            <p className="text-sm text-muted-foreground">Étudiants Enregistrés</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-financial mb-2">142</div>
            <p className="text-sm text-muted-foreground">Tickets Vendus Aujourd'hui</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-success mb-2">21,300 F</div>
            <p className="text-sm text-muted-foreground">Revenus du Jour</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-info mb-2">128</div>
            <p className="text-sm text-muted-foreground">Validations du Jour</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
