
import { PrismaClient } from '@prisma/client';

import { z } from 'zod';

const prisma = new PrismaClient();
const brandsSchema = z.array(z.object({
    name: z.string(),
    image: z.object({ optimized: z.string().url() }),
}));

async function main() {
    console.log('ğŸŒ± Starting Brand Seeding...');

    try {
        const response = await fetch('https://raw.githubusercontent.com/filippofilip95/car-logos-dataset/master/logos/data.json');

        if (!response.ok) {
            throw new Error(`Failed to fetch data: ${response.statusText}`);
        }

        const brands = brandsSchema.parse(await response.json());
        console.log(`ğŸ“¦ Fetched ${brands.length} brands from remote source.`);

        let count = 0;

        for (const brand of brands) {
            const result = await prisma.car.updateMany({
                where: { brand: { equals: brand.name, mode: 'insensitive' }, brandLogo: null },
                data: { brandLogo: brand.image.optimized },
            });
            count += result.count;
        }

        console.log(`\nâœ… Updated logos for ${count} cars.`);
    } catch (error) {
        console.error('âŒ Seeding failed:', error);
        process.exitCode = 1;
    } finally {
        await prisma.$disconnect();
    }
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
