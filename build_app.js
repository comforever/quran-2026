const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const tempDir = path.join(__dirname, 'build_temp_directory');
const currentDir = __dirname;

console.log('--- Starting Build Process for Linux ---');

try {
    // 1. Cleanup
    if (fs.existsSync(tempDir)) {
        console.log('Cleaning old temp dir...');
        fs.rmSync(tempDir, { recursive: true, force: true });
    }

    // 2. Create temp dir
    fs.mkdirSync(tempDir);

    // 3. Copy project files
    console.log('1. Copying project files...');
    const exclude = ['dist', 'build_temp_directory', '.git', '.vscode', 'node_modules', 'build_app.js', 'create_backup.js'];
    const files = fs.readdirSync('.');
    
    for (const file of files) {
        if (!exclude.includes(file)) {
            execSync(`cp -r "${file}" "${tempDir}/"`);
        }
    }

    // 4. Copy node_modules (this might be slow, but it's reliable)
    console.log('2. Copying node_modules...');
    if (fs.existsSync('node_modules')) {
        execSync(`cp -r node_modules "${tempDir}/"`);
    }

    // 5. Build
    console.log('3. Building...');
    execSync('npm run build', { cwd: tempDir, stdio: 'inherit' });

    // 6. Move files
    console.log('4. Moving Linux binaries...');
    const distPath = path.join(tempDir, 'dist');
    if (fs.existsSync(distPath)) {
        const buildFiles = fs.readdirSync(distPath);
        for (const file of buildFiles) {
            if (file.endsWith('.AppImage') || file.endsWith('.deb') || file.endsWith('.rpm')) {
                let targetName = file;
                if (file.endsWith('.AppImage')) {
                    targetName = 'المصحف_الشامل_2026.AppImage';
                } else if (file.endsWith('.deb')) {
                    targetName = 'quran-2026.deb';
                } else if (file.endsWith('.rpm')) {
                    targetName = 'quran-2026.rpm';
                }
                
                console.log(`Moving: ${file} -> ${targetName}`);
                fs.copyFileSync(path.join(distPath, file), path.join(currentDir, targetName));
            }
        }
    }

    // 7. Cleanup
    console.log('5. Cleaning up...');
    fs.rmSync(tempDir, { recursive: true, force: true });

    console.log('--- Done! ---');

} catch (err) {
    console.error('Build failed:', err);
    process.exit(1);
}
