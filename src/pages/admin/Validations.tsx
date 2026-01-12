import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

// Données fictives pour la démonstration
const initialValidations = [
	{
		id: 1,
		student: "Marie Kouassi",
		driver: "Jean Dupont",
		time: "2025-07-07 08:10",
		bus: "BUS-12",
		before: 500,
		after: 200,
		alert: false,
	},
	{
		id: 2,
		student: "Jean Diabré",
		driver: "Fatou Ndiaye",
		time: "2025-07-07 08:12",
		bus: "BUS-08",
		before: 300,
		after: 100,
		alert: true,
	},
	{
		id: 3,
		student: "Fatou Traoré",
		driver: "Mohamed Ali",
		time: "2025-07-07 08:15",
		bus: "BUS-12",
		before: 200,
		after: 0,
		alert: false,
	},
];

const Validations: React.FC = () => {
	const [search, setSearch] = useState("");

	const filtered = initialValidations.filter((v) =>
		v.student.toLowerCase().includes(search.toLowerCase()) ||
		v.driver.toLowerCase().includes(search.toLowerCase()) ||
		v.bus.toLowerCase().includes(search.toLowerCase()) ||
		v.time.includes(search)
	);

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle className="text-3xl font-bold tracking-tight">Historique des Validations</CardTitle>
					<p className="text-muted-foreground">
						Consultez toutes les validations de trajets effectuées dans le système.
					</p>
				</CardHeader>
				<CardContent className="space-y-4">
					<Input
						placeholder="Recherche étudiant, chauffeur, bus ou heure..."
						value={search}
						onChange={e => setSearch(e.target.value)}
						className="max-w-xs mb-2"
					/>
					<div className="overflow-x-auto">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Étudiant</TableHead>
									<TableHead>Chauffeur</TableHead>
									<TableHead>Heure</TableHead>
									<TableHead>Bus</TableHead>
									<TableHead>Solde avant</TableHead>
									<TableHead>Solde après</TableHead>
									<TableHead>Alerte</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filtered.map((v) => (
									<TableRow key={v.id} className="hover:bg-muted/30">
										<TableCell className="font-medium">{v.student}</TableCell>
										<TableCell>{v.driver}</TableCell>
										<TableCell>{v.time}</TableCell>
										<TableCell>{v.bus}</TableCell>
										<TableCell className="font-mono">{v.before} F</TableCell>
										<TableCell className="font-mono">{v.after} F</TableCell>
										<TableCell>
											{v.alert ? (
												<Badge variant="destructive">Suspect</Badge>
											) : (
												<Badge variant="secondary">RAS</Badge>
											)}
										</TableCell>
									</TableRow>
								))}
								{filtered.length === 0 && (
									<TableRow>
										<TableCell colSpan={7} className="text-center text-muted-foreground">
											Aucune validation trouvée.
										</TableCell>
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

export default Validations;
