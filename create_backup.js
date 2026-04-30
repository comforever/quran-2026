const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const date = new Date().toISOString().replace(/T/, '_').replace(/:/g, '-').split('.')[0];
const backupDir = path.join(__dirname, 'backups', `backup_${date}`);

console.log(`--- Creating Backup: ${backupDir} ---`);

try {
    if (!fs.existsSync(path.join(__dirname, 'backups'))) {
        fs.mkdirSync(path.join(__dirname, 'backups'));
    }
    fs.mkdirSync(backupDir);

    const exclude = ['node_modules', 'dist', '.git', 'build_temp_directory', 'backups'];
    const files = fs.readdirSync('.');
    
    for (const file of files) {
        if (!exclude.includes(file)) {
            execSync(`cp -r "${file}" "${backupDir}/"`);
        }
    }

    console.log('--- Backup Done! ---');
} catch (err) {
    console.error('Backup failed:', err);
    process.exit(1);
}
