const os = require('os');
const { exec } = require('child_process');

// Función para obtener el uso de CPU por núcleo
function getCPUStats() {
    const cpus = os.cpus();
    console.log('\n--- Uso de CPU por Núcleo ---');
    cpus.forEach((cpu, index) => {
        const total = Object.values(cpu.times).reduce((acc, tv) => acc + tv, 0);
        const usage = 100 - (100 * cpu.times.idle / total);
        console.log(`Núcleo ${index}: ${usage.toFixed(2)}% [${cpu.model}]`);
    });
}

// Función para listar procesos activos (Usando comandos de sistema Linux)
function getActiveProcesses() {
    console.log('\n--- Procesos Activos (Top 5 por CPU) ---');
    // Ejecutamos 'ps' para obtener PID, %CPU y Comando
    exec('ps -eo pid,pcpu,comm --sort=-pcpu | head -n 6', (err, stdout) => {
        if (err) return console.error(err);
        console.log(stdout);
    });
}

// Función para generar estrés (Carga sintética)
function generateStress() {
    console.log('\n[!] Iniciando proceso de estrés en CPU por 10 segundos...');
    const endTime = Date.now() + 10000;
    while (Date.now() < endTime) {
        Math.sqrt(Math.random() * Math.random()); // Operación costosa
    }
    console.log('[✓] Estrés finalizado.');
}

// Loop de monitoreo en tiempo real
setInterval(() => {
    console.clear();
    console.log(`Monitor de Sistema - OS: ${os.platform()} | Arch: ${os.arch()}`);
    getCPUStats();
    getActiveProcesses();
    console.log('\nPresiona Ctrl+C para salir o espera el ciclo...');
}, 2000);

// Ejecutar estrés si se pasa un argumento (ej: node monitor.js stress)
if (process.argv[2] === 'stress') {
    generateStress();
}

