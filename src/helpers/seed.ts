import { Role } from "@prisma/client";
import * as bcrypt from 'bcryptjs';
import config from "../config";
import prisma from "../shared/prisma";

const seedSuperAdmin = async () => {
    try {
        // Check if admin credentials are configured
        if (!config.admin_password || !config.admin_email || !config.salt_round) {
            console.log("⚠️ Admin credentials not configured. Skipping super admin seeding.");
            console.log("Please set ADMIN_EMAIL, ADMIN_PASSWORD, and SALT_ROUND environment variables.");
            return;
        }

        const isExistSuperAdmin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });

        if (isExistSuperAdmin) {
            console.log("✓ Super admin already exists!");
            return;
        };

        const hashedPassword = await bcrypt.hash(config.admin_password, Number(config.salt_round));

        const superAdminData = await prisma.user.create({
            data: {
                email: config.admin_email,
                password: hashedPassword,
                role: 'ADMIN' as Role,
                name: 'Admin'
            }
        });

        console.log("✓ Super Admin Created Successfully!", superAdminData);
    }
    catch (err) {
        console.error("❌ Error seeding super admin:", err);
    }
    
};

export default seedSuperAdmin;