import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Hash da senha
  const passwordHash = await bcrypt.hash('admin123', 10);

  // Criar tenant
  const existingTenant = await prisma.tenant.findUnique({
    where: { slug: 'igreja-modelo' },
  });

  let tenant = existingTenant;

  if (!existingTenant) {
    tenant = await prisma.tenant.create({
      data: {
        name: 'Igreja Modelo',
        slug: 'igreja-modelo',
        email: 'contato@igrejamodelo.com',
        plan: 'basic',
      },
    });
    console.log(`✅ Tenant created: ${tenant.name}`);
  } else {
    console.log(`✅ Tenant exists: ${tenant!.name}`);
  }

  // Criar usuário admin
  const existingUser = await prisma.user.findUnique({
    where: { email: 'admin@igrejamodelo.com' },
  });

  let admin = existingUser;

  if (!existingUser) {
    admin = await prisma.user.create({
      data: {
        email: 'admin@igrejamodelo.com',
        passwordHash,
        firstName: 'Admin',
        lastName: 'Geral',
      },
    });
    console.log(`✅ Admin user created: ${admin.email}`);
  } else {
    console.log(`✅ Admin user exists: ${admin!.email}`);
  }

  // Criar membership
  const existingMembership = await prisma.membership.findUnique({
    where: {
      userId_tenantId: {
        userId: admin!.id,
        tenantId: tenant!.id,
      },
    },
  });

  if (!existingMembership) {
    await prisma.membership.create({
      data: {
        userId: admin!.id,
        tenantId: tenant!.id,
        role: 'admin',
      },
    });
    console.log(`✅ Membership created`);
  }

  // Criar tags padrão
  const tags = ['Novo Visitante', 'Membro Ativo', 'Líder', 'Voluntário', 'Conselheiro'];
  for (const tagName of tags) {
    const existingTag = await prisma.tag.findFirst({
      where: { tenantId: tenant!.id, name: tagName },
    });
    if (!existingTag) {
      await prisma.tag.create({
        data: {
          tenantId: tenant!.id,
          name: tagName,
          color: '#6366f1',
        },
      });
    }
  }
  console.log(`✅ Default tags created`);

  // Criar tipos de serviço
  const serviceTypes = [
    { name: 'Culto Domingo Manhã', description: 'Culto principal de domingo' },
    { name: 'Culto Domingo Noite', description: 'Culto de domingo à noite' },
    { name: 'Culto Quarta-feira', description: 'Culto de meio de semana' },
    { name: 'Ensaio de Louvor', description: 'Ensaio da equipe de louvor' },
  ];

  for (const svc of serviceTypes) {
    const existingService = await prisma.service.findFirst({
      where: { tenantId: tenant!.id, name: svc.name },
    });
    if (!existingService) {
      await prisma.service.create({
        data: {
          tenantId: tenant!.id,
          name: svc.name,
          description: svc.description,
        },
      });
    }
  }
  console.log(`✅ Service types created`);

  // Criar pessoas de exemplo
  const peopleData = [
    { firstName: 'João', lastName: 'Silva', email: 'joao@email.com', phone: '11999990001', status: 'member' },
    { firstName: 'Maria', lastName: 'Santos', email: 'maria@email.com', phone: '11999990002', status: 'member' },
    { firstName: 'Pedro', lastName: 'Oliveira', email: 'pedro@email.com', phone: '11999990003', status: 'attender' },
    { firstName: 'Ana', lastName: 'Costa', email: 'ana@email.com', phone: '11999990004', status: 'visitor' },
    { firstName: 'Carlos', lastName: 'Ferreira', email: 'carlos@email.com', phone: '11999990005', status: 'member' },
  ];

  const createdPeople: any[] = [];

  for (const p of peopleData) {
    const existingPerson = await prisma.person.findFirst({
      where: { tenantId: tenant!.id, email: p.email },
    });
    if (!existingPerson) {
      const person = await prisma.person.create({
        data: {
          tenantId: tenant!.id,
          ...p,
        },
      });
      createdPeople.push(person);
    } else {
      createdPeople.push(existingPerson);
    }
  }
  console.log(`✅ Sample people created (${createdPeople.length})`);

  // Criar grupos de exemplo
  const existingGroup = await prisma.group.findFirst({
    where: { tenantId: tenant!.id, name: 'Grupo Jovens Luz' },
  });

  let group: any = existingGroup;

  if (!existingGroup && createdPeople.length > 0) {
    group = await prisma.group.create({
      data: {
        tenantId: tenant!.id,
        name: 'Grupo Jovens Luz',
        description: 'Grupo de jovens da igreja',
        type: 'cell',
        meetingDay: 'friday',
        meetingTime: '19:30',
        leaderId: createdPeople[0].id,
      },
    });

    // Adicionar membros ao grupo
    for (let i = 0; i < Math.min(3, createdPeople.length); i++) {
      const person = createdPeople[i];
      await prisma.groupMember.create({
        data: {
          groupId: group.id,
          personId: person.id,
          role: i === 0 ? 'leader' : 'member',
        },
      });
    }
    console.log(`✅ Sample group created with members`);
  } else if (existingGroup) {
    console.log(`✅ Group already exists`);
  }

  // Criar service plan futuro
  const existingPlan = await prisma.servicePlan.findFirst({
    where: { tenantId: tenant!.id },
  });

  if (!existingPlan && createdPeople.length > 0) {
    const nextSunday = new Date();
    nextSunday.setDate(nextSunday.getDate() + (7 - nextSunday.getDay()) % 7 + 1);
    nextSunday.setHours(18, 0, 0, 0);

    const serviceType = await prisma.service.findFirst({
      where: { tenantId: tenant!.id },
    });

    if (serviceType) {
      const plan = await prisma.servicePlan.create({
        data: {
          tenantId: tenant!.id,
          serviceId: serviceType.id,
          date: nextSunday,
          status: 'draft',
        },
      });

      // Atribuir voluntários
      for (let i = 0; i < Math.min(3, createdPeople.length); i++) {
        const person = createdPeople[i];
        await prisma.volunteerAssignment.create({
          data: {
            tenantId: tenant!.id,
            servicePlanId: plan.id,
            personId: person.id,
            role: i === 0 ? 'Louvor' : 'Recepção',
            status: 'assigned',
          },
        });
      }
      console.log(`✅ Sample service plan created with assignments`);
    }
  } else if (existingPlan) {
    console.log(`✅ Service plan already exists`);
  }

  console.log('\n🎉 Seed completed successfully!');
  console.log('\n📋 Demo credentials:');
  console.log('   Tenant: igreja-modelo');
  console.log('   Email:  admin@igrejamodelo.com');
  console.log('   Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
