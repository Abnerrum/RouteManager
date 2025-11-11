import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { MapView } from "@/components/Map";
import { PRIORITY_COLORS, STATUS_COLORS } from "@/const";
import { MapPin, Clock, AlertCircle, ArrowLeft, Loader2 } from "lucide-react";

export default function RouteDetail() {
  const params = useParams();
  const [, navigate] = useLocation();
  const routeId = parseInt(params?.id as string);
  const [newStatus, setNewStatus] = useState<string>("");

  const { data: route, isLoading } = trpc.routes.getById.useQuery(routeId);
  const updateRoute = trpc.routes.update.useMutation({
    onSuccess: () => {
      setNewStatus("");
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!route) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Rota não encontrada</p>
          <Button onClick={() => navigate("/routes")}>Voltar para Rotas</Button>
        </div>
      </div>
    );
  }

  const handleStatusChange = (status: string) => {
    updateRoute.mutate({
      id: routeId,
      status: status as "pending" | "in_progress" | "completed",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Map Background */}
      <div className="h-96 bg-gray-200 relative">
        <MapView
          initialCenter={{
            lat: route.originLat ? parseFloat(route.originLat.toString()) : -15.7975,
            lng: route.originLng ? parseFloat(route.originLng.toString()) : -48.0891,
          }}
          initialZoom={12}
          onMapReady={(map: google.maps.Map) => {
            // Map is ready
          }}
          className="w-full h-full"
        />
      </div>

      {/* Content */}
      <div className="relative -mt-32 px-8 pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Header Card */}
          <Card className="bg-white shadow-lg mb-6">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <Button
                  variant="ghost"
                  onClick={() => navigate("/routes")}
                  className="mb-4"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">{route.title}</h1>
                  <div className="flex gap-2 mb-4">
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

                <div>
                  <div className="text-sm text-gray-600 font-medium mb-2">Status</div>
                  <Select value={newStatus || route.status} onValueChange={handleStatusChange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pendente</SelectItem>
                      <SelectItem value="in_progress">Em Andamento</SelectItem>
                      <SelectItem value="completed">Concluída</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="text-sm text-gray-600 font-medium mb-2">Prioridade</div>
                  <Select defaultValue={route.priority}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Baixa</SelectItem>
                      <SelectItem value="medium">Média</SelectItem>
                      <SelectItem value="high">Alta</SelectItem>
                      <SelectItem value="urgent">Urgente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Route Information */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Informações da Rota</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 font-medium mb-1">Origem</div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-900">{route.originAddress}</p>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-600 font-medium mb-1">Destino</div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-900">{route.destinationAddress}</p>
                  </div>
                </div>

                {route.distance && (
                  <div>
                    <div className="text-sm text-gray-600 font-medium mb-1">Distância</div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <p className="text-gray-900">{route.distance} km</p>
                    </div>
                  </div>
                )}

                {route.estimatedTime && (
                  <div>
                    <div className="text-sm text-gray-600 font-medium mb-1">Tempo Estimado</div>
                    <p className="text-gray-900">{route.estimatedTime}</p>
                  </div>
                )}

                {route.description && (
                  <div>
                    <div className="text-sm text-gray-600 font-medium mb-1">Descrição</div>
                    <p className="text-gray-900">{route.description}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Statistics */}
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-blue-600 font-medium">Distância Total</div>
                  <div className="text-2xl font-bold text-blue-900 mt-1">
                    {route.distance || "N/A"} km
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-green-600 font-medium">Tempo Estimado</div>
                  <div className="text-2xl font-bold text-green-900 mt-1">
                    {route.estimatedTime || "N/A"}
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-sm text-purple-600 font-medium">Prioridade</div>
                  <div className="text-2xl font-bold text-purple-900 mt-1 capitalize">
                    {route.priority}
                  </div>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-sm text-orange-600 font-medium">Status</div>
                  <div className="text-2xl font-bold text-orange-900 mt-1 capitalize">
                    {route.status === "pending" && "Pendente"}
                    {route.status === "in_progress" && "Em Andamento"}
                    {route.status === "completed" && "Concluída"}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
