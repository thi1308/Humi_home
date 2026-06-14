const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let orig = content;

    // 1. Move main.js to <head> with defer
    if (content.includes('<script src="assets/js/main.js"></script>')) {
        content = content.replace(/\s*<script src="assets\/js\/main\.js"><\/script>\s*/, '\n');
        content = content.replace('</head>', '    <script src="assets/js/main.js" defer></script>\n</head>');
    }

    // 2. Wrap <nav> in <header>
    if (!content.includes('<header>\n    <nav') && !content.includes('<header class="w-full border-b')) {
        // Wait, thongtinthanhtoan.html has <header class="w-full border-b..."> already instead of nav!
        if (content.includes('<!-- TopNavBar -->')) {
            content = content.replace(/(<!-- TopNavBar -->\s*<nav[\s\S]*?<\/nav>)/, '<header>\n    $1\n    </header>');
        }
    }

    // 3. Move FABs to <footer>
    let fabRegex = /(\s*<!-- Side Navigation [^>]*>\s*<div[^>]*class="fixed bottom-base right-base[^>]*>[\s\S]*?<\/button>\s*<\/div>)/;
    let fabMatch = content.match(fabRegex);
    if (fabMatch) {
        let fabHtml = fabMatch[1];
        content = content.replace(fabRegex, '');
        content = content.replace(/<\/footer>/, `    ${fabHtml.trim()}\n    </footer>`);
    }

    // 4. Handle trangchu.html specifically for <main> wrapper
    if (file === 'trangchu.html') {
        // change <header id="hero-slider" to <section
        content = content.replace(/<header\s+class="([^"]*)"\s+id="hero-slider">/, '<section class="$1" id="hero-slider">');
        content = content.replace(/<\/header>\s*<!-- Features Section -->/, '</section>\n    <!-- Features Section -->');
        
        // Wrap everything between </header> (the nav one) and <footer in <main>
        let navHeaderEnd = content.indexOf('</header>');
        let footerStart = content.indexOf('<footer');
        if (navHeaderEnd !== -1 && footerStart !== -1) {
            let beforeMain = content.substring(0, navHeaderEnd + 9);
            let insideMain = content.substring(navHeaderEnd + 9, footerStart);
            let afterMain = content.substring(footerStart);
            
            content = beforeMain + '\n    <main class="flex-grow">' + insideMain + '    </main>\n    ' + afterMain;
        }
    }

    if (content !== orig) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Refactored DOM structure in ${file}`);
    }
});
