import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Criar locadora de exemplo
  const locadora = await prisma.locadora.upsert({
    where: { cnpj: '12345678000100' },
    update: {},
    create: {
      name: 'REC Locadora Principal',
      cnpj: '12345678000100',
      address: 'Rua Principal, 123, Lisboa',
      phone: '+351 21 123 4567',
      email: 'contato@reclocadora.pt',
      active: true,
    },
  })

  // Criar utilizador administrador
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@recsistema.com' },
    update: {},
    create: {
      email: 'admin@recsistema.com',
      name: 'Administrador',
      password: hashedPassword,
      role: 'ADMIN',
      active: true,
      locadoraId: locadora.id,
    },
  })

  // Criar utilizador gerente
  const managerPassword = await bcrypt.hash('manager123', 12)
  
  const managerUser = await prisma.user.upsert({
    where: { email: 'gerente@recsistema.com' },
    update: {},
    create: {
      email: 'gerente@recsistema.com',
      name: 'Gerente da Locadora',
      password: managerPassword,
      role: 'MANAGER',
      active: true,
      locadoraId: locadora.id,
    },
  })

  // Criar veículos de exemplo
  const vehicles = [
    {
      plate: 'ABC-1234',
      model: 'Civic',
      brand: 'Honda',
      year: 2022,
      color: 'Branco',
      mileage: 15000,
      dailyRate: 120.00,
      status: 'AVAILABLE',
      locadoraId: locadora.id,
    },
    {
      plate: 'DEF-5678',
      model: 'Corolla',
      brand: 'Toyota',
      year: 2021,
      color: 'Prata',
      mileage: 25000,
      dailyRate: 110.00,
      status: 'RENTED',
      locadoraId: locadora.id,
    },
    {
      plate: 'GHI-9012',
      model: 'HB20',
      brand: 'Hyundai',
      year: 2023,
      color: 'Azul',
      mileage: 8000,
      dailyRate: 90.00,
      status: 'MAINTENANCE',
      locadoraId: locadora.id,
    },
    {
      plate: 'JKL-3456',
      model: 'Polo',
      brand: 'Volkswagen',
      year: 2022,
      color: 'Vermelho',
      mileage: 12000,
      dailyRate: 100.00,
      status: 'AVAILABLE',
      locadoraId: locadora.id,
    },
    {
      plate: 'MNO-7890',
      model: 'Fiesta',
      brand: 'Ford',
      year: 2020,
      color: 'Preto',
      mileage: 35000,
      dailyRate: 85.00,
      status: 'AVAILABLE',
      locadoraId: locadora.id,
    },
  ]

  for (const vehicleData of vehicles) {
    await prisma.vehicle.upsert({
      where: { plate: vehicleData.plate },
      update: {},
      create: vehicleData,
    })
  }

  console.log('✅ Base de dados inicializada com sucesso!')
  console.log('📧 Admin: admin@recsistema.com / admin123')
  console.log('📧 Gerente: gerente@recsistema.com / manager123')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

