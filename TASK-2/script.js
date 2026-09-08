
class Stopwatch {
    constructor() {
       
        this.timeDisplay = document.getElementById('timeDisplay');
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.lapList = document.getElementById('lapList');
        this.themeToggle = document.getElementById('themeToggle');
        
       
        this.startTime = 0;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.lapCounter = 0;
        this.laps = [];
        
        
        this.isDarkMode = this.getStoredTheme();
        
       
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.applyTheme();
        this.updateDisplay();
        this.updateButtonStates();
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.stopBtn.addEventListener('click', () => this.stop());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.lapBtn.addEventListener('click', () => this.recordLap());
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }
    
    start() {
        if (!this.isRunning) {
            this.startTime = Date.now() - this.elapsedTime;
            this.timerInterval = setInterval(() => this.updateTimer(), 10);
            this.isRunning = true;
            this.updateButtonStates();
        }
    }
    
    stop() {
        if (this.isRunning) {
            clearInterval(this.timerInterval);
            this.isRunning = false;
            this.updateButtonStates();
        }
    }
    
    reset() {
        this.stop();
        this.elapsedTime = 0;
        this.lapCounter = 0;
        this.laps = [];
        this.updateDisplay();
        this.updateButtonStates();
        this.clearLapList();
    }
    
    recordLap() {
        if (this.isRunning) {
            this.lapCounter++;
            const lapTime = this.elapsedTime;
            const formattedTime = this.formatTime(lapTime);
            
            this.laps.push({
                number: this.lapCounter,
                time: lapTime,
                formatted: formattedTime
            });
            
            this.addLapToList(this.lapCounter, formattedTime);
        }
    }
    
    updateTimer() {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
    }
    
    updateDisplay() {
        const formattedTime = this.formatTime(this.elapsedTime);
        this.timeDisplay.textContent = formattedTime;
    }
    
    formatTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const ms = Math.floor((milliseconds % 1000) / 10);
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
    }
    
    updateButtonStates() {
        if (this.isRunning) {
            this.startBtn.disabled = true;
            this.stopBtn.disabled = false;
            this.lapBtn.disabled = false;
            this.startBtn.textContent = 'Running';
        } else {
            this.startBtn.disabled = false;
            this.stopBtn.disabled = true;
            this.lapBtn.disabled = true;
            this.startBtn.textContent = 'Start';
        }
        
     
        this.resetBtn.disabled = false;
    }
    
    addLapToList(lapNumber, lapTime) {
        
        const noLapsMessage = this.lapList.querySelector('.no-laps');
        if (noLapsMessage) {
            noLapsMessage.remove();
        }
        
      
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `
            <span class="lap-number">Lap ${lapNumber}</span>
            <span class="lap-time">${lapTime}</span>
        `;
        
        
        this.lapList.insertBefore(lapItem, this.lapList.firstChild);
        
        
        lapItem.style.animation = 'slideIn 0.3s ease-out';
    }
    
    clearLapList() {
        this.lapList.innerHTML = '<div class="no-laps">No laps recorded</div>';
    }
    
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.applyTheme();
        this.storeTheme();
    }
    
    applyTheme() {
        const body = document.body;
        const themeIcon = this.themeToggle.querySelector('.theme-icon');
        
        if (this.isDarkMode) {
            body.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
            this.themeToggle.setAttribute('aria-label', 'Switch to light mode');
        } else {
            body.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
            this.themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
    
    getStoredTheme() {
        const stored = localStorage.getItem('stopwatch-theme');
        if (stored) {
            return stored === 'dark';
        }
        
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    
    storeTheme() {
        localStorage.setItem('stopwatch-theme', this.isDarkMode ? 'dark' : 'light');
    }
    
    handleKeyboard(event) {
        
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch (event.code) {
            case 'Space':
                event.preventDefault();
                if (this.isRunning) {
                    this.stop();
                } else {
                    this.start();
                }
                break;
            case 'KeyR':
                event.preventDefault();
                this.reset();
                break;
            case 'KeyL':
                event.preventDefault();
                if (this.isRunning) {
                    this.recordLap();
                }
                break;
            case 'KeyT':
                event.preventDefault();
                this.toggleTheme();
                break;
        }
    }
    
    
    getElapsedTime() {
        return this.elapsedTime;
    }
    
    getLaps() {
        return [...this.laps];
    }
    
    getFormattedTime() {
        return this.formatTime(this.elapsedTime);
    }
    
    exportLaps() {
        if (this.laps.length === 0) {
            return 'No laps recorded';
        }
        
        let exportText = 'Stopwatch Lap Times\n';
        exportText += '==================\n\n';
        
        this.laps.forEach(lap => {
            exportText += `Lap ${lap.number}: ${lap.formatted}\n`;
        });
        
        exportText += `\nTotal Time: ${this.getFormattedTime()}\n`;
        exportText += `Total Laps: ${this.laps.length}\n`;
        
        return exportText;
    }
}


class StopwatchUtils {
    static downloadLaps(stopwatch) {
        const data = stopwatch.exportLaps();
        const blob = new Blob([data], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `stopwatch-laps-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        URL.revokeObjectURL(url);
    }
    
    static copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Copied to clipboard');
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        } else {
           
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    }
    
    static formatDuration(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    }
}
class PerformanceMonitor {
    constructor() {
        this.startTime = performance.now();
        this.frameCount = 0;
        this.lastFrameTime = this.startTime;
    }
    
    update() {
        this.frameCount++;
        const currentTime = performance.now();
        
        
        if (this.frameCount % 1000 === 0) {
            const avgFrameTime = (currentTime - this.startTime) / this.frameCount;
            console.log(`Average frame time: ${avgFrameTime.toFixed(2)}ms`);
        }
        
        this.lastFrameTime = currentTime;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    
    window.stopwatch = new Stopwatch();
    
    
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.performanceMonitor = new PerformanceMonitor();
    }
    
    
    console.log('Keyboard Shortcuts:');
    console.log('Space: Start/Stop');
    console.log('R: Reset');
    console.log('L: Record Lap (when running)');
    console.log('T: Toggle Theme');
    
    
    document.addEventListener('contextmenu', (e) => {
        if (e.target.closest('.lap-list')) {
            e.preventDefault();
            
            const menu = document.createElement('div');
            menu.style.cssText = `
                position: fixed;
                top: ${e.clientY}px;
                left: ${e.clientX}px;
                background: var(--bg-secondary);
                border: 1px solid var(--border-color);
                border-radius: 8px;
                padding: 8px 0;
                box-shadow: 0 4px 12px var(--shadow);
                z-index: 1000;
            `;
            
            const copyOption = document.createElement('div');
            copyOption.textContent = 'Copy Lap Times';
            copyOption.style.cssText = `
                padding: 8px 16px;
                cursor: pointer;
                color: var(--text-primary);
            `;
            copyOption.addEventListener('click', () => {
                StopwatchUtils.copyToClipboard(window.stopwatch.exportLaps());
                document.body.removeChild(menu);
            });
            
            const downloadOption = document.createElement('div');
            downloadOption.textContent = 'Download Lap Times';
            downloadOption.style.cssText = `
                padding: 8px 16px;
                cursor: pointer;
                color: var(--text-primary);
            `;
            downloadOption.addEventListener('click', () => {
                StopwatchUtils.downloadLaps(window.stopwatch);
                document.body.removeChild(menu);
            });
            
            menu.appendChild(copyOption);
            menu.appendChild(downloadOption);
            document.body.appendChild(menu);

            setTimeout(() => {
                document.addEventListener('click', () => {
                    if (document.body.contains(menu)) {
                        document.body.removeChild(menu);
                    }
                }, { once: true });
            }, 0);
        }
    });
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
    });
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Stopwatch, StopwatchUtils, PerformanceMonitor };
}

