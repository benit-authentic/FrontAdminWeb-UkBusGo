import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";

// Données fictives pour la démonstration
const initialTransactions = [
	{
		id: 1,
		student: "Marie Kouassi",
		date: "2025-07-01 09:15",
		amount: 300,
		payment: "Flooz",
	},
	{
		id: 2,
		student: "Jean Diabré",
		date: "2025-07-01 10:22",
		amount: 500,
		payment: "Mixx",
	},
	{
		id: 3,
		student: "Fatou Traoré",
		date: "2025-07-02 14:05",
		amount: 200,
		payment: "Flooz",
	},
	{
		id: 4,
		student: "Kofi Asante",
		date: "2025-07-03 08:40",
		amount: 600,
		payment: "Mixx",
	},
];

const Transactions: React.FC = () => {
	const [search, setSearch] = useState("");
	const [filter, setFilter] = useState("all");

	const filtered = initialTransactions.filter((t) => {
		const matchesSearch =
			t.student.toLowerCase().includes(search.toLowerCase()) ||
			t.date.includes(search);
		const matchesFilter = filter === "all" || t.payment === filter;
		return matchesSearch && matchesFilter;
	});

	return (
		<div className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle className="text-3xl font-bold tracking-tight">
						Historique des Transactions
					</CardTitle>
					<p className="text-muted-foreground">
						Visualisez tous les achats de tickets et opérations financières du
						système.
					</p>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
						<div className="flex gap-2 flex-1">
							<Input
								placeholder="Recherche par étudiant ou date..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className="max-w-xs"
							/>
							<select
								value={filter}
								onChange={(e) => setFilter(e.target.value)}
								className="px-3 py-2 border rounded-md bg-background"
							>
								<option value="all">Tous les paiements</option>
								<option value="Flooz">Flooz</option>
								<option value="Mixx">Mixx</option>
							</select>
						</div>
						<Button variant="outline" className="gap-2">
							<Download className="w-4 h-4" />
							Exporter (CSV)
						</Button>
					</div>
					<div className="overflow-x-auto">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Étudiant</TableHead>
									<TableHead>Date</TableHead>
									<TableHead>Montant</TableHead>
									<TableHead>Paiement</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filtered.map((t) => (
									<TableRow key={t.id} className="hover:bg-muted/30">
										<TableCell className="font-medium">{t.student}</TableCell>
										<TableCell>{t.date}</TableCell>
										<TableCell className="font-mono">
											{t.amount} F
										</TableCell>
										<TableCell>
											<Badge
												variant={
													t.payment === "Flooz"
														? "default"
														: "secondary"
												}
											>
												{t.payment}
											</Badge>
										</TableCell>
									</TableRow>
								))}
								{filtered.length === 0 && (
									<TableRow>
										<TableCell
											colSpan={4}
											className="text-center text-muted-foreground"
										>
											Aucune transaction trouvée.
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

export default Transactions;
