import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Contar veículos por status
    const vehicleStats = await prisma.vehicle.groupBy({
      by: ['status'],
      _count: {
        id: true
      }
    })

    // Calcular estatísticas
    const stats = {
      totalVehicles: 0,
      emTratamento: 0,
      recuperados: 0,
      perdidos: 0,
      emInvestigacao: 0,
      processoLegal: 0
    }

    vehicleStats.forEach(stat => {
      const count = stat._count.id
      stats.totalVehicles += count

      switch (stat.status) {
        case 'em_tratamento':
          stats.emTratamento = count
          break
        case 'recuperado':
          stats.recuperados = count
          break
        case 'perdido':
          stats.perdidos = count
          break
        case 'em_investigacao':
          stats.emInvestigacao = count
          break
        case 'processo_legal':
          stats.processoLegal = count
          break
      }
    })

    // Para administradores, incluir estatísticas adicionais
    if (session.user.role === 'admin') {
      const totalUsers = await prisma.user.count({
        where: { is_active: true }
      })
      
      const totalRentACars = await prisma.rentACar.count({
        where: { is_active: true }
      })

      return NextResponse.json({
        ...stats,
        totalUsers,
        totalRentACars
      })
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

