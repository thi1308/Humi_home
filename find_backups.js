const fs = require('fs');
const path = require('path');

const historyDir = 'C:\\Users\\PC\\AppData\\Roaming\\Code\\User\\History';
if (!fs.existsSync(historyDir)) {
    console.log('No history dir');
    process.exit(0);
}

const folders = fs.readdirSync(historyDir);
const targetFiles = [
    'dangkydangnhap.html', 'thongtinthanhtoan.html', 'chitietdichvu.html',
    'chitietsanpham.html', 'danhmucsanpham.html', 'dichvu.html', 'giohang.html',
    'ketquatimkiem.html', 'lienhe.html', 'Sanpham.html', 'vechungtoi.html'
];

let foundBackups = {};

folders.forEach(folder => {
    let entriesPath = path.join(historyDir, folder, 'entries.json');
    if (fs.existsSync(entriesPath)) {
        try {
            let data = JSON.parse(fs.readFileSync(entriesPath, 'utf8'));
            let fileUri = data.resource || '';
            // fileUri usually looks like file:///c%3A/humiHome/dichvu.html
            if (fileUri.toLowerCase().includes('humihome')) {
                targetFiles.forEach(tf => {
                    if (fileUri.toLowerCase().endsWith(tf.toLowerCase())) {
                        if (!foundBackups[tf]) foundBackups[tf] = [];
                        // Sort entries by timestamp (highest is most recent)
                        let entries = data.entries || [];
                        entries.sort((a, b) => b.timestamp - a.timestamp);
                        if (entries.length > 0) {
                            foundBackups[tf].push({
                                folder: folder,
                                latestEntry: entries[0].id,
                                timestamp: entries[0].timestamp
                            });
                        }
                    }
                });
            }
        } catch (e) {}
    }
});

// For each target file, pick the most recent backup that is OLDER than the script execution time.
// The script executed around 2026-06-14T17:30:00Z. Let's just find the most recent one.
// Wait, the MOST recent one is AFTER my script because VS Code might have auto-saved it!
// We need to look at ALL entries for each file and print them out.
for (let tf in foundBackups) {
    console.log(`\nBackups for ${tf}:`);
    let entriesList = [];
    foundBackups[tf].forEach(b => {
        let entriesPath = path.join(historyDir, b.folder, 'entries.json');
        let data = JSON.parse(fs.readFileSync(entriesPath, 'utf8'));
        data.entries.forEach(e => {
            entriesList.push({
                file: path.join(historyDir, b.folder, e.id),
                time: new Date(e.timestamp).toISOString()
            });
        });
    });
    entriesList.sort((a, b) => b.time.localeCompare(a.time));
    entriesList.slice(0, 5).forEach(e => {
        console.log(`  ${e.time} - ${e.file}`);
    });
}
