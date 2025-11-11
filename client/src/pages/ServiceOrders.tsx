import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Trash2, Plus, Loader2, FileText, MapPin } from "lucide-react";

export default function ServiceOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    orderNumber: "",
    function: "",
    productModel: "",
    city: "",
    description: "",
    estimatedTime: "",
    materials: "",
  });

  const { data: orders, isLoading, refetch } = trpc.serviceOrders.list.useQuery();
  const createOrder = trpc.serviceOrders.create.useMutation({
    onSuccess: () => {
      refetch();
      setOpen(false);
      setFormData({
        orderNumber: "",
        function: "",
        productModel: "",
        city: "",
        description: "",
        estimatedTime: "",
        materials: "",
      });
    },
  });
  const deleteOrder = trpc.serviceOrders.delete.useMutation({
    onSuccess: () => refetch(),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const filteredOrders = (orders || []).filter((order) =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.function.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.orderNumber || !formData.function || !formData.city) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    createOrder.mutate({
      orderNumber: formData.orderNumber,
      function: formData.function,
      productModel: formData.productModel,
      city: formData.city,
      description: formData.description,
      estimatedTime: formData.estimatedTime,
      materials: formData.materials,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Ordens de Serviço</h1>
            <p className="text-gray-600">Gerenciar ordens de serviço</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Nova Ordem
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Adicionar Nova Ordem de Serviço</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Número da Ordem *
                    </label>
                    <Input
                      placeholder="Ex: OS-001"
                      value={formData.orderNumber}
                      onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Função *
                    </label>
                    <Input
                      placeholder="Ex: Manutenção"
                      value={formData.function}
                      onChange={(e) => setFormData({ ...formData, function: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Modelo do Produto
                    </label>
                    <Input
                      placeholder="Ex: AC-2000"
                      value={formData.productModel}
                      onChange={(e) => setFormData({ ...formData, productModel: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cidade *
                    </label>
                    <Input
                      placeholder="Ex: Brasília"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descrição
                  </label>
                  <Textarea
                    placeholder="Descrição detalhada do serviço..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tempo Estimado
                    </label>
                    <Input
                      placeholder="Ex: 2h"
                      value={formData.estimatedTime}
                      onChange={(e) => setFormData({ ...formData, estimatedTime: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Materiais
                    </label>
                    <Input
                      placeholder="Ex: Óleo, filtro"
                      value={formData.materials}
                      onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={createOrder.isPending}>
                    {createOrder.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Criando...
                      </>
                    ) : (
                      "Criar Ordem"
                    )}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <Card className="bg-white mb-6">
          <CardContent className="pt-6">
            <Input
              placeholder="Buscar por número, função ou cidade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-gray-300"
            />
          </CardContent>
        </Card>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <Card className="bg-white">
              <CardContent className="pt-12 pb-12 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Nenhuma ordem de serviço encontrada</p>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id} className="bg-white hover:shadow-lg transition">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-blue-100 px-3 py-1 rounded-lg">
                          <span className="font-semibold text-blue-900">{order.orderNumber}</span>
                        </div>
                        <span className="text-gray-600 font-medium">{order.function}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600 font-medium mb-1">Modelo</div>
                          <p className="text-gray-900">{order.productModel || "N/A"}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                          <div>
                            <div className="text-gray-600 font-medium mb-1">Cidade</div>
                            <p className="text-gray-900">{order.city}</p>
                          </div>
                        </div>
                      </div>

                      {order.description && (
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-gray-600">{order.description}</p>
                        </div>
                      )}

                      {(order.estimatedTime || order.materials) && (
                        <div className="mt-3 flex gap-4 text-sm">
                          {order.estimatedTime && (
                            <div>
                              <span className="text-gray-600 font-medium">Tempo: </span>
                              <span className="text-gray-900">{order.estimatedTime}</span>
                            </div>
                          )}
                          {order.materials && (
                            <div>
                              <span className="text-gray-600 font-medium">Materiais: </span>
                              <span className="text-gray-900">{order.materials}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteOrder.mutate(order.id)}
                      disabled={deleteOrder.isPending}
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
