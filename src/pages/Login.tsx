import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Wifi } from "lucide-react";
import { loginAdmin } from "@/services/authService";
import axios from "axios";

const Login: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [serverStatus, setServerStatus] = useState<"idle" | "testing" | "success" | "error">("idle");
  const navigate = useNavigate();

  const testServerConnection = async () => {
    setServerStatus("testing");
    setError("");
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${API_URL}/health`, { timeout: 5000 });
      
      if (response.status === 200) {
        setServerStatus("success");
        setTimeout(() => setServerStatus("idle"), 3000);
      }
    } catch (err) {
      setServerStatus("error");
      setError("Impossible de se connecter au serveur backend");
      setTimeout(() => setServerStatus("idle"), 3000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      // Ajouter le préfixe +228 au numéro
      const fullPhone = `+228${phone}`;
      const result = await loginAdmin(fullPhone, password);
      if (result.success && result.data && result.data.admin && result.data.accessToken) {
        localStorage.setItem("isAdminAuthenticated", "true");
        localStorage.setItem("adminToken", result.data.accessToken);
        localStorage.setItem("adminData", JSON.stringify(result.data.admin));
        navigate("/admin");
      } else {
        setError("Accès refusé : vous n'êtes pas administrateur");
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data?.message || "Identifiants invalides");
      } else {
        setError("Erreur de connexion au serveur");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <img src="/logouk.png" alt="UKBusGO" className="h-16 w-auto" />
          </div>
          <CardTitle className="text-center text-2xl font-bold">UKBusGO</CardTitle>
          <p className="text-center text-sm text-muted-foreground">Connexion Admin</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                +228
              </span>
              <Input
                type="tel"
                placeholder="91234567"
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                maxLength={8}
                required
                autoFocus
                className="pl-16"
              />
            </div>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Mot de passe"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && <div className="text-destructive text-sm text-center">{error}</div>}
            <Button type="submit" className="w-full">Se connecter</Button>
            
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">ou</span>
              </div>
            </div>
            
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={testServerConnection}
              disabled={serverStatus === "testing"}
            >
              <Wifi className={`w-4 h-4 mr-2 ${
                serverStatus === "testing" ? "animate-pulse" : ""
              } ${
                serverStatus === "success" ? "text-green-500" : ""
              } ${
                serverStatus === "error" ? "text-red-500" : ""
              }`} />
              {serverStatus === "testing" && "Test en cours..."}
              {serverStatus === "success" && "Serveur connecté ✓"}
              {serverStatus === "error" && "Erreur de connexion"}
              {serverStatus === "idle" && "Tester la connexion au serveur"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
