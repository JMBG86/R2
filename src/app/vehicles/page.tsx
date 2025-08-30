'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'

interface Vehicle {
  id: string
  plate: string
  model: string
  brand: string
  year: number
  color: string
  status: string
  dailyRate: number
}

export default function VehiclesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/login')
      return
    }

    // Simular dados para demonstração
    setTimeout(() => {
      setVehicles([
        {
          id: '1',
          plate: 'ABC-1234',
          model: 'Civic',
          brand: 'Honda',
          year: 2022,
          color: 'Branco',
          status: 'AVAILABLE',
          dailyRate: 120.00
        },
        {
          id: '2',
          plate: 'DEF-5678',
          model: 'Corolla',
          brand: 'Toyota',
          year: 2021,
          color: 'Prata',
          status: 'RENTED',
          dailyRate: 110.00
        },
        {
          id: '3',
          plate: 'GHI-9012',
          model: 'HB20',
          brand: 'Hyundai',
          year: 2023,
          color: 'Azul',
          status: 'MAINTENANCE',
          dailyRate: 90.00
        }
      ])
      setLoading(false)
    }, 1000)
  }, [session, status, router])

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-green-100 text-green-800'
      case 'RENTED':
        return 'bg-yellow-100 text-yellow-800'
      case 'MAINTENANCE':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return 'Disponível'
      case 'RENTED':
        return 'Alugado'
      case 'MAINTENANCE':
        return 'Manutenção'
      default:
        return status
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Gestão de Veículos</h1>
            <p className="mt-2 text-gray-600">Gerencie a frota de veículos da sua locadora</p>
          </div>

          {/* Actions */}
          <div className="mb-6 flex justify-between items-center">
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="Pesquisar veículos..."
                className="input-field w-64"
              />
              <select className="input-field w-40">
                <option value="">Todos os status</option>
                <option value="AVAILABLE">Disponível</option>
                <option value="RENTED">Alugado</option>
                <option value="MAINTENANCE">Manutenção</option>
              </select>
            </div>
            
            {(session.user.role === 'ADMIN' || session.user.role === 'MANAGER') && (
              <button className="btn-primary">
                <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Adicionar Veículo
              </button>
            )}
          </div>

          {/* Vehicles Table */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Veículo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Placa
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ano
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tarifa Diária
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {vehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {vehicle.brand} {vehicle.model}
                        </div>
                        <div className="text-sm text-gray-500">{vehicle.color}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {vehicle.plate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {vehicle.year}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(vehicle.status)}`}>
                        {getStatusText(vehicle.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      €{vehicle.dailyRate.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-primary-600 hover:text-primary-900 mr-4">
                        Ver
                      </button>
                      {(session.user.role === 'ADMIN' || session.user.role === 'MANAGER') && (
                        <button className="text-indigo-600 hover:text-indigo-900">
                          Editar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Mostrando <span className="font-medium">1</span> a <span className="font-medium">3</span> de{' '}
              <span className="font-medium">3</span> resultados
            </div>
            <div className="flex space-x-2">
              <button className="btn-secondary" disabled>
                Anterior
              </button>
              <button className="btn-secondary" disabled>
                Próximo
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

