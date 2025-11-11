import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { PRIORITY_COLORS, STATUS_COLORS } from "@/const";
import { MapPin, Clock, Trash2, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Routes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const { data: routes, isLoading, refetch } = trpc.routes.list.useQuery();
  const deleteRoute = trpc.routes.delete.useMutation({
    onSuccess: () => refetch(),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const filteredRoutes = (routes || []).filter((route) => {
    const matchesSearch = route.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.originAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || route.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || route.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Rotas</h1>
            <p className="text-gray-600">Gerenciar todas as rotas de técnicos</p>
          </div>
          <Link href="/routes/create">
            <a>
              <Button className="bg-blue-600 hover:bg-blue-700">
                + Nova Rota
              </Button>
            </a>
          </Link>
        </div>

        {/* Filters */}
        <Card className="bg-white mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="Buscar por título ou endereço..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-gray-300"
              />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Status</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="in_progress">Em Andamento</SelectItem>
                  <SelectItem value="completed">Concluída</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Prioridade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as Prioridades</SelectItem>
                  <SelectItem value="low">Baixa</SelectItem>
                  <SelectItem value="medium">Média</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                  <SelectItem value="urgent">Urgente</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setPriorityFilter("all");
                }}
              >
                Limpar Filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Routes List */}
        <div className="space-y-4">
          {filteredRoutes.length === 0 ? (
            <Card className="bg-white">
              <CardContent className="pt-12 pb-12 text-center">
                <p className="text-gray-500 text-lg">Nenhuma rota encontrada</p>
              </CardContent>
            </Card>
          ) : (
            filteredRoutes.map((route) => (
              <Card key={route.id} className="bg-white hover:shadow-lg transition">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <Link href={`/routes/${route.id}`}>
                      <a className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              {route.title}
                            </h3>
                            <div className="space-y-2 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{route.originAddress}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{route.destinationAddress}</span>
                              </div>
                              {route.distance && (
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4" />
                                  <span>{route.distance} km</span>
                                </div>
                              )}
                            </div>
                            <div className="flex gap-2 mt-3">
                              <Badge className={PRIORITY_COLORS[route.priority]}>
                                {route.priority}
                              </Badge>
                              <Badge className={STATUS_COLORS[route.status]}>
                                {route.status === "pending" && "Pendente"}
                                {route.status === "in_progress" && "Em Andamento"}
                                {route.status === "completed" && "Concluída"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </a>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteRoute.mutate(route.id)}
                      disabled={deleteRoute.isPending}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
