const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.resolve(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.tsx') || file.endsWith('.html') || file.endsWith('.json')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk('./src').concat([path.resolve(__dirname, 'index.html')]);

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        if (content.includes('Han Akademi')) {
            // Replaces "Han Akademi" with "Adana Han Akademi"
            content = content.replace(/Han Akademi/g, 'Adana Han Akademi');
            fs.writeFileSync(file, content);
            console.log('Updated', file);
        }
    }
});
console.log('Done!');
