import bcrypt from 'bcryptjs';

const password = process.argv[2];
if (!password) {
  console.error('Uso: npx ts-node src/scripts/setup-admin.ts TU_PASSWORD_AQUI');
  process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
console.log('\nAgrega esto a tu .env:');
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
