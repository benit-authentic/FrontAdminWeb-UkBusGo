import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const initialPayments = ["Flooz", "Mixx"];

const Settings: React.FC = () => {
  const [ticketPrice, setTicketPrice] = useState(300);
  const [payments, setPayments] = useState(initialPayments);
  const [newPayment, setNewPayment] = useState("");
  const [offline, setOffline] = useState(false);
  const [validity, setValidity] = useState(60);

  const addPayment = () => {
    if (newPayment && !payments.includes(newPayment)) {
      setPayments([...payments, newPayment]);
      setNewPayment("");
    }
  };
  const removePayment = (p: string) => setPayments(payments.filter(pm => pm !== p));

  const handleSave = () => {
    // Mock save
    alert("Paramètres sauvegardés !");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight">Paramètres du système</CardTitle>
          <p className="text-muted-foreground">
            Configurez les paramètres globaux du système de tickets numériques.
          </p>
        </CardHeader>
        <form onSubmit={e => { e.preventDefault(); handleSave(); }}>
          <CardContent className="space-y-6">
            {/* Tarif du ticket */}
            <div>
              <label className="block font-medium mb-1">Tarif du ticket (F CFA)</label>
              <Input
                type="number"
                min={0}
                value={ticketPrice}
                onChange={e => setTicketPrice(Number(e.target.value))}
                className="max-w-xs"
              />
            </div>
            {/* Modes de paiement */}
            <div>
              <label className="block font-medium mb-1">Modes de paiement disponibles</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {payments.map(pm => (
                  <Badge key={pm} variant="secondary" className="flex items-center gap-1">
                    {pm}
                    <button type="button" className="ml-1 text-destructive" onClick={() => removePayment(pm)}>&times;</button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Ajouter un mode..."
                  value={newPayment}
                  onChange={e => setNewPayment(e.target.value)}
                  className="max-w-xs"
                />
                <Button type="button" onClick={addPayment} variant="outline">Ajouter</Button>
              </div>
            </div>
            {/* Fonctionnalités */}
            <div className="flex items-center gap-4">
              <Switch id="offline" checked={offline} onCheckedChange={setOffline} />
              <label htmlFor="offline" className="font-medium">Activer la validation offline</label>
            </div>
            {/* Durée de validité */}
            {/* <div>
              <label className="block font-medium mb-1">Durée de validité d’un ticket (minutes)</label>
              <Input
                type="number"
                min={1}
                value={validity}
                onChange={e => setValidity(Number(e.target.value))}
                className="max-w-xs"
              />
            </div> */}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="ml-auto">Sauvegarder</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Settings;
