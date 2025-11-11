import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { PRIORITY_COLORS, STATUS_COLORS } from "@/const";
import { MapPin, Clock, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: routes, isLoading: routesLoading } = trpc.routes.list.useQuery();
  const { data: technicians } = trpc.technicians.list.useQuery();

  if (routesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const pendingRoutes = routes?.filter((r) => r.status === "pending") || [];
  const inProgressRoutes = routes?.filter((r) => r.status === "in_progress") || [];
  const completedRoutes = routes?.filter((r) => r.status === "completed") || [];
  const activeTechnicians = technicians?.filter((t) => t.status === "active") || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Visão geral das rotas e estatísticas</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total de Rotas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{routes?.length || 0}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Pendentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-500">{pendingRoutes.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Em Andamento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{inProgressRoutes.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Concluídas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{completedRoutes.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Técnicos Ativos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{activeTechnicians.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Routes Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Routes */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-gray-500" />
                Pendentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingRoutes.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhuma rota pendente</p>
              ) : (
                pendingRoutes.slice(0, 3).map((route) => (
                  <Link key={route.id} href={`/routes/${route.id}`}>
                    <a className="block p-3 border rounded-lg hover:bg-gray-50 transition">
                      <div className="font-medium text-sm text-gray-900">{route.title}</div>
                      <div className="text-xs text-gray-500 mt-1">{route.originAddress}</div>
                      <Badge className={`mt-2 ${PRIORITY_COLORS[route.priority]}`}>
                        {route.priority}
                      </Badge>
                    </a>
                  </Link>
                ))
              )}
              {pendingRoutes.length > 3 && (
                <Link href="/routes">
                  <a className="text-blue-600 text-sm font-medium hover:underline">
                    Ver todas ({pendingRoutes.length})
                  </a>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* In Progress Routes */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                Em Andamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {inProgressRoutes.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhuma rota em andamento</p>
              ) : (
                inProgressRoutes.slice(0, 3).map((route) => (
                  <Link key={route.id} href={`/routes/${route.id}`}>
                    <a className="block p-3 border rounded-lg hover:bg-gray-50 transition">
                      <div className="font-medium text-sm text-gray-900">{route.title}</div>
                      <div className="text-xs text-gray-500 mt-1">{route.distance} km</div>
                      <Badge className={`mt-2 ${STATUS_COLORS[route.status]}`}>
                        Em andamento
                      </Badge>
                    </a>
                  </Link>
                ))
              )}
              {inProgressRoutes.length > 3 && (
                <Link href="/routes">
                  <a className="text-blue-600 text-sm font-medium hover:underline">
                    Ver todas ({inProgressRoutes.length})
                  </a>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Completed Routes */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Concluídas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {completedRoutes.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhuma rota concluída</p>
              ) : (
                completedRoutes.slice(0, 3).map((route) => (
                  <Link key={route.id} href={`/routes/${route.id}`}>
                    <a className="block p-3 border rounded-lg hover:bg-gray-50 transition">
                      <div className="font-medium text-sm text-gray-900">{route.title}</div>
                      <div className="text-xs text-gray-500 mt-1">{route.distance} km</div>
                      <Badge className={`mt-2 ${STATUS_COLORS[route.status]}`}>
                        Concluída
                      </Badge>
                    </a>
                  </Link>
                ))
              )}
              {completedRoutes.length > 3 && (
                <Link href="/routes">
                  <a className="text-blue-600 text-sm font-medium hover:underline">
                    Ver todas ({completedRoutes.length})
                  </a>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <Link href="/routes/create">
            <a>
              <Button className="bg-blue-600 hover:bg-blue-700">
                + Nova Rota
              </Button>
            </a>
          </Link>
          <Link href="/technicians">
            <a>
              <Button variant="outline">
                Gerenciar Técnicos
              </Button>
            </a>
          </Link>
          <Link href="/service-orders">
            <a>
              <Button variant="outline">
                Ordens de Serviço
              </Button>
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
