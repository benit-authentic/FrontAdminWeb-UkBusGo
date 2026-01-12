import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
	Table,
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchDrivers } from "@/services/userService";
import { User } from "@/types/user";

const Drivers: React.FC = () => {
	const [drivers, setDrivers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		fetchDrivers()
			.then((response) => {
				console.log("Réponse API /admins/drivers:", response);
				// Le backend retourne { success: true, data: [...], message: "..." }
				const driversList = response.data || [];
				setDrivers(driversList);
				setLoading(false);
			})
			.catch((err) => {
				console.error("Erreur lors du chargement des chauffeurs:", err);
				setError("Erreur lors du chargement des chauffeurs");
				setLoading(false);
			});
	}, []);

	const toggleStatus = (id: string) => {
		setDrivers((drivers) =>
			drivers.map((driver) =>
				driver._id === id
					? { ...driver, isActive: !driver.isActive }
					: driver
			)
		);
	};

	if (loading) return <div>Chargement...</div>;
	if (error) return <div>{error}</div>;

	return (
		<div className="space-y-6">
			{/* Header */}
			<div>
				<h1 className="text-3xl font-bold tracking-tight">Gestion des Chauffeurs</h1>
				<p className="text-muted-foreground">
					Gérez les chauffeurs, surveillez les validations et détectez les comportements inhabituels.
				</p>
			</div>

			{/* Stats Cards */}
			<div className="grid gap-4 md:grid-cols-3">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Total Chauffeurs</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{drivers.length}</div>
						<p className="text-xs text-muted-foreground">Chauffeurs enregistrés</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Chauffeurs Actifs</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{drivers.filter(d => d.isActive).length}
						</div>
						<p className="text-xs text-muted-foreground">
							{drivers.length > 0 ? Math.round((drivers.filter(d => d.isActive).length / drivers.length) * 100) : 0}% du total
						</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Chauffeurs Inactifs</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{drivers.filter(d => !d.isActive).length}
						</div>
						<p className="text-xs text-muted-foreground">Nécessitent attention</p>
					</CardContent>
				</Card>
			</div>

			{/* Table */}
			<Card>
				<CardHeader>
					<CardTitle>Liste des Chauffeurs</CardTitle>
				</CardHeader>
				<CardContent className="overflow-x-auto">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Nom</TableHead>
								<TableHead>Email</TableHead>
								<TableHead>Téléphone</TableHead>
								<TableHead>Statut</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{drivers.length === 0 ? (
								<TableRow>
									<TableCell colSpan={4} className="text-center text-muted-foreground">
										Aucun chauffeur trouvé
									</TableCell>
								</TableRow>
							) : (
								drivers.map((driver) => (
									<TableRow key={driver._id}>
										<TableCell className="font-medium">
											{driver.firstName} {driver.lastName}
										</TableCell>
										<TableCell>{driver.email || "-"}</TableCell>
										<TableCell>{driver.phone || "-"}</TableCell>
										<TableCell>
											<Badge
												variant={
													driver.isActive ? "default" : "destructive"
												}
												className={driver.isActive ? "bg-success text-success-foreground" : ""}
											>
												{driver.isActive ? "Actif" : "Inactif"}
											</Badge>
										</TableCell>
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
};

export default Drivers;
