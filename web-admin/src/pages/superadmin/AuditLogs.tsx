/**
 * 📝 AUDIT LOGS - Logs d'audit SuperAdmin
 *
 * Page de consultation des logs d'audit avec :
 * - Liste des actions effectuées
 * - Filtres par action, utilisateur, période
 * - Détails de chaque action
 * - Niveaux de criticité
 *
 * @author Taasisi Team
 * @version 1.0.0
 */

import React, { useState, useEffect, useMemo } from "react";
import {
  FileText,
  Search,
  Filter,
  Download,
  Shield,
  School,
  Loader2,
  Info,
  AlertCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminStats,
} from "../../components/ui/SuperAdmin";

import type {
  AuditLogEntry,
  ActionAudit,
  NiveauCriticite,
} from "../../types/superadmin";
import { AuditLogService } from "../../services/EcoleService";

const getActionLabel = (action: ActionAudit): string => {
  switch (action) {
    case "creation_ecole":
      return "Création école";
    case "modification_ecole":
      return "Modification école";
    case "suspension_ecole":
      return "Suspension école";
    case "reactivation_ecole":
      return "Réactivation école";
    case "suppression_ecole":
      return "Suppression école";
    case "impersonation_start":
      return "Début impersonnalisation";
    case "impersonation_end":
      return "Fin impersonnalisation";
    case "modification_abonnement":
      return "Changement abonnement";
    case "enregistrement_paiement":
      return "Paiement enregistré";
    case "broadcast_sent":
      return `Broadcast`;
    case "login":
      return `Connexion`;
    case "logout":
      return `Déconnexion`;
    case "password_reset":
      return `Reset mot de passe`;
    default:
      return action;
  }
};

// =============================================================================
// COMPOSANT
// =============================================================================

const AuditLogs: React.FC = () => {
  // États
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedLog, setExpandedLog] = useState<number | null>(null);

  // Filtres
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState<ActionAudit | "">("");
  const [criticiteFilter, setCriticiteFilter] = useState<NiveauCriticite | "">(
    "",
  );
  const [periodeFilter, setPeriodeFilter] = useState<
    "24h" | "7days" | "30days" | "all"
  >("7days");
  const [showFilters, setShowFilters] = useState(false);

  // =============================================================================
  // CHARGEMENT
  // =============================================================================

  // Fonction de chargement des logs depuis l'API
  const fetchLogs = async () => {
    setLoading(true);
    try {
      // Construire les filtres selon la période sélectionnée
      const filters: {
        action?: ActionAudit;
        criticite?: NiveauCriticite;
        page?: number;
        limit?: number;
      } = {
        page: 1,
        limit: 100,
      };
      if (actionFilter) filters.action = actionFilter;
      if (criticiteFilter) filters.criticite = criticiteFilter;

      const response = await AuditLogService.getAll(filters);
      setLogs(response.logs || []);
    } catch (error) {
      console.error("Erreur lors du chargement des logs:", error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actionFilter, criticiteFilter]);

  // =============================================================================
  // HELPERS
  // =============================================================================

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "À l'instant";
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    if (diffDays < 7) return `Il y a ${diffDays}j`;

    return date.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCriticiteIcon = (criticite: NiveauCriticite) => {
    switch (criticite) {
      case "info":
        return <Info className="w-4 h-4 text-blue-500" />;
      case "warning":
        return <AlertCircle className="w-4 h-4 text-amber-500" />;
      case "critical":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  const getCriticiteColor = (criticite: NiveauCriticite) => {
    switch (criticite) {
      case "info":
        return "bg-blue-100 text-blue-800";
      case "warning":
        return "bg-amber-100 text-amber-800";
      case "critical":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // =============================================================================
  // FILTRAGE
  // =============================================================================

  const filteredLogs = useMemo(() => {
    const now = new Date();

    return logs.filter((log) => {
      // Recherche
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        const detailsStr =
          typeof log.details === "string"
            ? log.details
            : JSON.stringify(log.details);

        if (
          !detailsStr.toLowerCase().includes(search) &&
          !log.acteur_email.toLowerCase().includes(search) &&
          !log.cible_nom?.toLowerCase().includes(search)
        ) {
          return false;
        }
      }

      // Action
      if (actionFilter && log.action !== actionFilter) {
        return false;
      }

      // Criticité
      if (criticiteFilter && log.criticite !== criticiteFilter) {
        return false;
      }

      // Période
      const logDate = new Date(log.timestamp);
      const diffMs = now.getTime() - logDate.getTime();
      const diffHours = diffMs / 3600000;

      if (periodeFilter === "24h" && diffHours > 24) return false;
      if (periodeFilter === "7days" && diffHours > 168) return false;
      if (periodeFilter === "30days" && diffHours > 720) return false;

      return true;
    });
  }, [logs, searchTerm, actionFilter, criticiteFilter, periodeFilter]);

  // =============================================================================
  // STATISTIQUES
  // =============================================================================

  const stats = useMemo(() => {
    const infos = filteredLogs.filter((l) => l.criticite === "info").length;
    const warnings = filteredLogs.filter(
      (l) => l.criticite === "warning",
    ).length;
    const criticals = filteredLogs.filter(
      (l) => l.criticite === "critical",
    ).length;

    return { total: filteredLogs.length, infos, warnings, criticals };
  }, [filteredLogs]);

  // =============================================================================
  // RENDER
  // =============================================================================

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Shield className="w-8 h-8 mr-3 text-purple-600" />
            Logs d'Audit
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Historique de toutes les actions SuperAdmin
          </p>
        </div>
        <SuperAdminButton variant="outline" icon={Download}>
          Exporter
        </SuperAdminButton>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <SuperAdminStats
          title="Total Actions"
          value={stats.total}
          icon={FileText}
          variant="default"
        />
        <SuperAdminStats
          title="Informatives"
          value={stats.infos}
          icon={Info}
          variant="info"
        />
        <SuperAdminStats
          title="Avertissements"
          value={stats.warnings}
          icon={AlertCircle}
          variant="warning"
        />
        <SuperAdminStats
          title="Critiques"
          value={stats.criticals}
          icon={XCircle}
          variant="error"
        />
      </div>

      {/* Filtres */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1 max-w-md">
              <SuperAdminInput
                placeholder="Rechercher dans les logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                {(["24h", "7days", "30days", "all"] as const).map((periode) => (
                  <button
                    key={periode}
                    onClick={() => setPeriodeFilter(periode)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      periodeFilter === periode
                        ? "bg-white shadow text-purple-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {periode === "24h"
                      ? "24h"
                      : periode === "7days"
                        ? "7j"
                        : periode === "30days"
                          ? "30j"
                          : "Tout"}
                  </button>
                ))}
              </div>

              <SuperAdminButton
                variant={showFilters ? "primary" : "outline"}
                icon={Filter}
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                Plus
              </SuperAdminButton>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Action
                </label>
                <select
                  value={actionFilter}
                  onChange={(e) =>
                    setActionFilter(e.target.value as ActionAudit)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Toutes les actions</option>
                  <option value="creation_ecole">Création école</option>
                  <option value="modification_ecole">Modification école</option>
                  <option value="suspension_ecole">Suspension école</option>
                  <option value="reactivation_ecole">Réactivation école</option>
                  <option value="suppression_ecole">Suppression école</option>
                  <option value="impersonation_start">
                    Début impersonnalisation
                  </option>
                  <option value="impersonation_end">
                    Fin impersonnalisation
                  </option>
                  <option value="modification_abonnement">
                    Changement abonnement
                  </option>
                  <option value="enregistrement_paiement">
                    Paiement enregistré
                  </option>
                  <option value="broadcast_sent">Broadcast</option>
                  <option value="login">Connexion</option>
                  <option value="logout">Déconnexion</option>
                  <option value="password_reset">Reset mot de passe</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Criticité
                </label>
                <select
                  value={criticiteFilter}
                  onChange={(e) =>
                    setCriticiteFilter(e.target.value as NiveauCriticite)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Tous les niveaux</option>
                  <option value="info">Info</option>
                  <option value="warning">Avertissement</option>
                  <option value="critical">Critique</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </SuperAdminCard>

      {/* Liste des logs */}
      <SuperAdminCard>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredLogs.map((log) => (
              <div key={log.id} className="hover:bg-gray-50">
                {/* Ligne principale */}
                <div
                  className="px-6 py-4 flex items-center cursor-pointer"
                  onClick={() =>
                    setExpandedLog(expandedLog === log.id ? null : log.id)
                  }
                >
                  {/* Criticité */}
                  <div className="mr-4">{getCriticiteIcon(log.criticite)}</div>

                  {/* Contenu principal */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getCriticiteColor(log.criticite)}`}
                      >
                        {getActionLabel(log.action)}
                      </span>
                      {log.ecole_nom && (
                        <span className="text-sm text-gray-500 flex items-center">
                          <School className="w-3 h-3 mr-1" />
                          {log.ecole_nom}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-900 mt-1">
                      {typeof log.details === "string"
                        ? log.details
                        : JSON.stringify(log.details)}
                    </p>
                  </div>

                  {/* Utilisateur et date */}
                  <div className="text-right mr-4">
                    <div className="text-sm text-gray-900">
                      {log.acteur_email}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatDate(log.timestamp)}
                    </div>
                  </div>

                  {/* Chevron */}
                  <div>
                    {expandedLog === log.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>

                {/* Détails expandés */}
                {expandedLog === log.id && (
                  <div className="px-6 pb-4 pl-14 bg-gray-50">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">ID:</span>
                        <span className="ml-2 font-mono">{log.id}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">IP:</span>
                        <span className="ml-2 font-mono">{log.ip_address}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">User Agent:</span>
                        <span className="ml-2 text-xs truncate">
                          {log.user_agent?.slice(0, 30)}...
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Date exacte:</span>
                        <span className="ml-2">
                          {new Date(log.timestamp).toLocaleString("fr-FR")}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              Aucun log trouvé
            </h3>
          </div>
        )}
      </SuperAdminCard>
    </div>
  );
};

export default AuditLogs;
