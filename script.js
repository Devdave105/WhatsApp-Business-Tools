// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.querySelector('.material-icons').textContent = 
            nav.classList.contains('active') ? 'close' : 'menu';
    });

    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.querySelector('.material-icons').textContent = 'menu';
        });
    });

    // Link Generator
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    const generateLinkBtn = document.getElementById('generate-link-btn');
    const linkResult = document.getElementById('link-result');
    const copyLinkBtn = document.getElementById('copy-link-btn');

    generateLinkBtn.addEventListener('click', () => {
        let phone = phoneInput.value.trim().replace(/\D/g, '');
        if (phone.length < 10) {
            linkResult.textContent = 'Please enter a valid phone number';
            return;
        }
        let link = `https://wa.me/${phone}`;
        const msg = messageInput.value.trim();
        if (msg) link += `?text=${encodeURIComponent(msg)}`;

        linkResult.innerHTML = `<a href="${link}" target="_blank" style="color:#00A884; word-break:break-all;">${link}</a>`;
        copyLinkBtn.disabled = false;
        copyLinkBtn.dataset.text = link;
    });

    copyLinkBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(copyLinkBtn.dataset.text);
        const original = copyLinkBtn.textContent;
        copyLinkBtn.textContent = 'Copied!';
        setTimeout(() => copyLinkBtn.textContent = original, 1800);
    });

    // Templates
    document.querySelectorAll('.copy-template').forEach(btn => {
        btn.addEventListener('click', () => {
            const textarea = btn.previousElementSibling;
            navigator.clipboard.writeText(textarea.value);
            const original = btn.textContent;
            btn.textContent = 'Copied!';
            setTimeout(() => btn.textContent = original, 1800);
        });
    });

    // QR Code
    const qrPhone = document.getElementById('qr-phone');
    const generateQrBtn = document.getElementById('generate-qr-btn');
    const qrCanvas = document.getElementById('qr-canvas');
    const downloadQrBtn = document.getElementById('download-qr-btn');

    generateQrBtn.addEventListener('click', () => {
        const phone = qrPhone.value.trim().replace(/\D/g, '');
        if (phone.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }
        qrCanvas.innerHTML = '';
        new QRCode(qrCanvas, {
            text: `https://wa.me/${phone}`,
            width: 220,
            height: 220,
            colorDark: "#E9EDEF",
            colorLight: "#111B21",
            correctLevel: QRCode.CorrectLevel.H
        });
        downloadQrBtn.disabled = false;
    });

    downloadQrBtn.addEventListener('click', () => {
        const canvas = qrCanvas.querySelector('canvas');
        if (canvas) {
            const link = document.createElement('a');
            link.download = 'whatsapp-business-qr.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
    });

    // Business Hours
    const openHour = document.getElementById('open-hour');
    const closeHour = document.getElementById('close-hour');
    const generateHoursBtn = document.getElementById('generate-hours-btn');
    const hoursResult = document.getElementById('hours-result');
    const copyHoursBtn = document.getElementById('copy-hours-btn');

    generateHoursBtn.addEventListener('click', () => {
        const open = openHour.options[openHour.selectedIndex].text;
        const close = closeHour.options[closeHour.selectedIndex].text;
        const message = `Thank you for your message!\nWe're available from ${open} to ${close}, Monday to Saturday.\nWe'll reply during working hours.`;

        hoursResult.textContent = message;
        copyHoursBtn.disabled = false;
        copyHoursBtn.dataset.text = message;
    });

    copyHoursBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(copyHoursBtn.dataset.text);
        const original = copyHoursBtn.textContent;
        copyHoursBtn.textContent = 'Copied!';
        setTimeout(() => copyHoursBtn.textContent = original, 1800);
    });
});

    // Country Code Formatter
    const countrySelect = document.getElementById('country-code');
    const formatPhoneInput = document.getElementById('format-phone');
    const formatBtn = document.getElementById('format-phone-btn');
    const formatResult = document.getElementById('format-result');
    const copyFormatBtn = document.getElementById('copy-format-btn');

    formatBtn.addEventListener('click', () => {
        let phone = formatPhoneInput.value.trim().replace(/\D/g, '');
        if (phone.length < 7) {
            formatResult.querySelector('.placeholder-text').textContent = 'Enter valid phone number';
            return;
        }

        const code = countrySelect.value === 'other' ? '' : countrySelect.value;
        const full = code + phone;
        const link = `https://wa.me/${full}`;

        formatResult.innerHTML = `<a href="${link}" target="_blank" style="color:var(--accent);word-break:break-all;">${link}</a>`;
        copyFormatBtn.disabled = false;
        copyFormatBtn.dataset.text = link;

        // Save to history
        saveToHistory(`Phone Link: ${link}`);
    });

    copyFormatBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(copyFormatBtn.dataset.text);
        const orig = copyFormatBtn.textContent;
        copyFormatBtn.textContent = 'Copied!';
        setTimeout(() => copyFormatBtn.textContent = orig, 1800);
    });

    // Text Formatter + Preview
    const formatTextArea = document.getElementById('format-text');
    const previewBubble = document.getElementById('preview-bubble');
    const previewText = document.getElementById('preview-text') || previewBubble.querySelector('span');
    const copyFormattedBtn = document.getElementById('copy-formatted-btn');

    formatTextArea.addEventListener('input', () => {
        let text = formatTextArea.value;

        // WhatsApp formatting: *bold*, _italic_, ~strikethrough~, ```monospace```
        text = text.replace(/\*(.*?)\*/g, '<b>$1</b>');
        text = text.replace(/_(.*?)_/g, '<i>$1</i>');
        text = text.replace(/~(.*?)~/g, '<s>$1</s>');
        text = text.replace(/```(.*?)```/gs, '<code>$1</code>');

        previewText.innerHTML = text || 'Your formatted message will appear here';
    });

    copyFormattedBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(formatTextArea.value);
        const orig = copyFormattedBtn.textContent;
        copyFormattedBtn.textContent = 'Copied!';
        setTimeout(() => copyFormattedBtn.textContent = orig, 1800);

        // Save to history
        if (formatTextArea.value.trim()) {
            saveToHistory(`Formatted: ${formatTextArea.value.substring(0, 60)}${formatTextArea.value.length > 60 ? '...' : ''}`);
        }
    });

    // History (localStorage)
    const historyList = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');

    function saveToHistory(item) {
        let history = JSON.parse(localStorage.getItem('wappToolsHistory')) || [];
        history.unshift({ text: item, time: new Date().toLocaleString() });
        if (history.length > 20) history.pop(); // limit to 20 items
        localStorage.setItem('wappToolsHistory', JSON.stringify(history));
        loadHistory();
    }

    function loadHistory() {
        const history = JSON.parse(localStorage.getItem('wappToolsHistory')) || [];
        if (history.length === 0) {
            historyList.innerHTML = '<span class="placeholder-text">No saved items yet</span>';
            return;
        }

        let html = '';
        history.forEach((item, index) => {
            html += `
                <div class="history-item">
                    <span class="text-preview">${item.text}</span>
                    <button class="btn btn-small" onclick="navigator.clipboard.writeText('${item.text}'); this.textContent='Copied!'; setTimeout(()=>this.textContent='Copy',1500)">Copy</button>
                </div>
            `;
        });
        historyList.innerHTML = html;
    }

    clearHistoryBtn.addEventListener('click', () => {
        if (confirm('Clear all saved history?')) {
            localStorage.removeItem('wappToolsHistory');
            loadHistory();
        }
    });

    // Load history on page load
    loadHistory();