import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { MapView } from "@/components/Map";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function CreateRoute() {
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState({
    title: "",
    technicianId: "",
    originAddress: "",
    destinationAddress: "",
    priority: "medium",
    distance: "",
    estimatedTime: "",
    description: "",
  });

  const { data: technicians, isLoading: techLoading } = trpc.technicians.list.useQuery();
  const createRoute = trpc.routes.create.useMutation({
    onSuccess: () => {
      navigate("/routes");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.technicianId || !formData.originAddress || !formData.destinationAddress) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    createRoute.mutate({
      title: formData.title,
      technicianId: parseInt(formData.technicianId),
      originAddress: formData.originAddress,
      destinationAddress: formData.destinationAddress,
      priority: formData.priority as "low" | "medium" | "high" | "urgent",
      distance: formData.distance,
      estimatedTime: formData.estimatedTime,
      description: formData.description,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/routes")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Nova Rota</h1>
          <p className="text-gray-600">Crie uma nova rota para um técnico</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <Card className="lg:col-span-2 bg-white">
            <CardHeader>
              <CardTitle>Informações da Rota</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título da Rota *
                  </label>
                  <Input
                    placeholder="Ex: Rota de Manutenção Segunda-feira"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Técnico Responsável *
                  </label>
                  <Select value={formData.technicianId} onValueChange={(value) => setFormData({ ...formData, technicianId: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um técnico" />
                    </SelectTrigger>
                    <SelectContent>
                      {techLoading ? (
                        <div className="p-2 text-center text-gray-500">Carregando...</div>
                      ) : technicians && technicians.length > 0 ? (
                        technicians.map((tech) => (
                          <SelectItem key={tech.id} value={tech.id.toString()}>
                            {tech.name} - {tech.specialty}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="p-2 text-center text-gray-500">Nenhum técnico disponível</div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Endereço de Origem *
                  </label>
                  <Input
                    placeholder="Ex: Rua Principal, 123, Brasília"
                    value={formData.originAddress}
                    onChange={(e) => setFormData({ ...formData, originAddress: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Endereço de Destino *
                  </label>
                  <Input
                    placeholder="Ex: Avenida Paulista, 1000, São Paulo"
                    value={formData.destinationAddress}
                    onChange={(e) => setFormData({ ...formData, destinationAddress: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prioridade
                    </label>
                    <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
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

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Distância (km)
                    </label>
                    <Input
                      type="text"
                      placeholder="Ex: 125.5"
                      value={formData.distance}
                      onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tempo Estimado
                  </label>
                  <Input
                    placeholder="Ex: 2h 30min"
                    value={formData.estimatedTime}
                    onChange={(e) => setFormData({ ...formData, estimatedTime: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrição
                  </label>
                  <Textarea
                    placeholder="Descrição detalhada da rota..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700"
                    disabled={createRoute.isPending}
                  >
                    {createRoute.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Criando...
                      </>
                    ) : (
                      "Criar Rota"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/routes")}
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Map Preview */}
          <Card className="bg-white h-fit">
            <CardHeader>
              <CardTitle>Visualização do Mapa</CardTitle>
            </CardHeader>
            <CardContent>
              <MapView
                initialCenter={{ lat: -15.7975, lng: -48.0891 }}
                initialZoom={12}
                className="h-96"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
