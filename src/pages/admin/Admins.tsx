import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { MoreVertical, Edit, Trash2, Shield, UserPlus } from "lucide-react";

const initialAdmins = [
  { id: 1, name: "Alice Koné", email: "alice@admin.com", role: "admin", status: "actif" },
  { id: 2, name: "Boris Traoré", email: "boris@admin.com", role: "analyste", status: "actif" },
  { id: 3, name: "Céline Diop", email: "celine@admin.com", role: "modérateur", status: "suspendu" },
];

const Admins: React.FC = () => {
  const [admins, setAdmins] = useState(initialAdmins);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("admin");

  const addAdmin = () => {
    if (name && email) {
      setAdmins([
        ...admins,
        { id: Date.now(), name, email, role, status: "actif" },
      ]);
      setName("");
      setEmail("");
      setRole("admin");
    }
  };

  const toggleStatus = (id: number) => {
    setAdmins(admins => admins.map(a =>
      a.id === id ? { ...a, status: a.status === "actif" ? "suspendu" : "actif" } : a
    ));
  };

  const removeAdmin = (id: number) => {
    setAdmins(admins => admins.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight">Gestion des comptes administrateurs</CardTitle>
          <p className="text-muted-foreground">Gérez les accès et rôles des administrateurs du système.</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Formulaire d'ajout */}
          <form className="flex flex-col md:flex-row gap-2 md:items-end" onSubmit={e => { e.preventDefault(); addAdmin(); }}>
            <Input placeholder="Nom" value={name} onChange={e => setName(e.target.value)} className="max-w-xs" />
            <Input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="max-w-xs" type="email" />
            <select value={role} onChange={e => setRole(e.target.value)} className="px-3 py-2 border rounded-md bg-background">
              <option value="admin">Admin complet</option>
              <option value="analyste">Analyste</option>
              <option value="modérateur">Modérateur</option>
            </select>
            <Button type="submit" className="gap-2"><UserPlus className="w-4 h-4" />Ajouter</Button>
          </form>
          {/* Tableau des admins */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {admins.map(a => (
                  <TableRow key={a.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium flex items-center gap-2">
                      {a.role === "admin" && <Shield className="w-4 h-4 text-blue-600" />}
                      {a.name}
                    </TableCell>
                    <TableCell>{a.email}</TableCell>
                    <TableCell>
                      <Badge variant={a.role === "admin" ? "default" : a.role === "analyste" ? "secondary" : "outline"}>
                        {a.role.charAt(0).toUpperCase() + a.role.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={a.status === "actif" ? "default" : "destructive"}>{a.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm"><MoreVertical className="w-4 h-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2" onClick={() => toggleStatus(a.id)}>
                            <Edit className="w-4 h-4" />
                            {a.status === "actif" ? "Suspendre" : "Réactiver"}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive" onClick={() => removeAdmin(a.id)}>
                            <Trash2 className="w-4 h-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {admins.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground">Aucun administrateur.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Admins;
