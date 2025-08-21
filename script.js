document.addEventListener('DOMContentLoaded', () => {
    const keyboardContainer = document.querySelector('.keyboard-container');
    const startButton = document.getElementById('startButton');
    let isTesting = false;
    const pressedKeys = new Set();
    let totalKeys = 0;

    const keyAliases = {
        'Print': 'PrintScreen', 
    };

    // ... (keyboardLayout and keyLabels objects remain the same as before) ...

    // 監聽鍵盤按下的事件 (最終更新版)
    document.addEventListener('keydown', (event) => {
        if (isTesting) {
            event.preventDefault();
            
            console.log(`偵測到的按鍵 code: "${event.code}", keyCode: ${event.keyCode}, location: ${event.location}`);

            let keyToFind = event.code;

            // --- 新增：後備偵測機制 ---
            // 如果 event.code 是空的 (某些鍵盤的特殊情況)
            if (keyToFind === '') {
                console.log('event.code 為空，啟用 keyCode 後備機制...');
                // 偵測右 Shift (keyCode: 16, location: 2)
                if (event.keyCode === 16 && event.location === 2) {
                    keyToFind = 'ShiftRight';
                    console.log(' -> 成功識別為: "ShiftRight"');
                }
                // 您可以在此為其他失效的按鍵添加類似的後備邏輯
            }
            
            // 檢查偵測到的 code 是否在我們的別名表中
            if (keyAliases[keyToFind]) {
                keyToFind = keyAliases[keyToFind]; 
                console.log(` -> 透過別名轉換為: "${keyToFind}"`);
            }
            
            const keyElement = document.querySelector(`[data-key="${keyToFind}"]`);

            if (keyElement && !keyElement.classList.contains('pressed')) {
                keyElement.classList.add('pressed');
                pressedKeys.add(keyToFind);

                if (pressedKeys.size === totalKeys) {
                    isTesting = false;
                    startButton.textContent = '重新測試';
                    startButton.disabled = false;
                    
                    const completeMessage = document.createElement('div');
                    completeMessage.classList.add('test-complete-message');
                    completeMessage.textContent = '測試完成！您的鍵盤運作正常。';
                    document.body.appendChild(completeMessage);
                }
            }
        }
    });
    
    // --- 為了讓您能直接複製貼上，此處補上未變更的函式與物件 ---
    const keyboardLayout = {
        main: [
            ['Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'],
            ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
            ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
            ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'],
            ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'],
            ['ControlLeft', 'MetaLeft', 'AltLeft', 'Space', 'AltRight', 'ContextMenu', 'ControlRight']
        ],
        extra: [
            ['PrintScreen', 'ScrollLock', 'Pause'],
            ['Insert', 'Home', 'PageUp'],
            ['Delete', 'End', 'PageDown'],
            [],
            ['ArrowUp'],
            ['ArrowLeft', 'ArrowDown', 'ArrowRight']
        ],
        numpad: [
            ['NumLock', 'NumpadDivide', 'NumpadMultiply', 'NumpadSubtract'],
            ['Numpad7', 'Numpad8', 'Numpad9', 'NumpadAdd'],
            ['Numpad4', 'Numpad5', 'Numpad6'],
            ['Numpad1', 'Numpad2', 'Numpad3', 'NumpadEnter'],
            ['Numpad0', 'NumpadDecimal']
        ]
    };
    const keyLabels = {
        'Escape': 'Esc', 'Backquote': '`', 'Backspace': 'Backspace', 'Tab': 'Tab',
        'BracketLeft': '[', 'BracketRight': ']', 'Backslash': '\\', 'CapsLock': 'Caps Lock',
        'Semicolon': ';', 'Quote': "'", 'Enter': 'Enter', 'ShiftLeft': 'Shift', 'ShiftRight': 'Shift',
        'Comma': ',', 'Period': '.', 'Slash': '/', 'ControlLeft': 'Ctrl', 'ControlRight': 'Ctrl',
        'MetaLeft': 'Win', 'AltLeft': 'Alt', 'AltRight': 'Alt', 'Space': ' ', 'ContextMenu': 'Menu',
        'NumpadDivide': '/', 'NumpadMultiply': '*', 'NumpadSubtract': '-', 'NumpadAdd': '+',
        'NumpadEnter': 'Enter', 'NumpadDecimal': '.', 'Insert': 'Ins', 'Home': 'Home', 'PageUp': 'PgUp',
        'Delete': 'Del', 'End': 'End', 'PageDown': 'PgDn', 'ArrowUp': '▲', 'ArrowLeft': '◄',
        'ArrowDown': '▼', 'ArrowRight': '►', 'PrintScreen': 'PrtSc', 'ScrollLock': 'ScrLk', 'Pause': 'Pause',
        'NumLock': 'NumLk'
    };
    function createKeyboard() {
        keyboardContainer.innerHTML = '';
        const mainKeyboardDiv = document.createElement('div');
        mainKeyboardDiv.classList.add('main-keyboard');
        createKeyRows(mainKeyboardDiv, keyboardLayout.main);
        const extraKeyboardDiv = document.createElement('div');
        extraKeyboardDiv.classList.add('extra-keyboard');
        createKeyRows(extraKeyboardDiv, keyboardLayout.extra);
        const numpadDiv = document.createElement('div');
        numpadDiv.classList.add('numpad');
        createKeyRows(numpadDiv, keyboardLayout.numpad);
        keyboardContainer.appendChild(mainKeyboardDiv);
        keyboardContainer.appendChild(extraKeyboardDiv);
        keyboardContainer.appendChild(numpadDiv);
        totalKeys = document.querySelectorAll('.key').length;
    }
    function createKeyRows(parentDiv, layout) {
        layout.forEach(row => {
            const rowDiv = document.createElement('div');
            rowDiv.classList.add('row');
            row.forEach(keyCode => {
                const keyDiv = document.createElement('div');
                keyDiv.classList.add('key');
                let keyText = keyCode;
                if (keyLabels[keyCode]) {
                    keyText = keyLabels[keyCode];
                } else if (keyCode.startsWith('Key')) {
                    keyText = keyCode.slice(3);
                } else if (keyCode.startsWith('Digit')) {
                    keyText = keyCode.slice(5);
                }
                keyDiv.textContent = keyText;
                keyDiv.dataset.key = keyCode;
                if (['Backspace', 'Tab', 'CapsLock', 'Enter', 'ShiftLeft', 'ShiftRight'].includes(keyCode)) {
                    keyDiv.classList.add('wide');
                } else if (keyCode === 'Space') {
                    keyDiv.classList.add('extra-wide');
                } else if (keyCode === 'Numpad0') {
                    keyDiv.classList.add('wide-horizontal');
                } else if (['NumpadAdd', 'NumpadEnter'].includes(keyCode)) {
                    keyDiv.classList.add('wide-vertical');
                }
                rowDiv.appendChild(keyDiv);
            });
            parentDiv.appendChild(rowDiv);
        });
    }
    startButton.addEventListener('click', () => {
        if (!isTesting) {
            isTesting = true;
            startButton.textContent = '測試中...';
            startButton.disabled = true;
            pressedKeys.clear();
            document.querySelectorAll('.key').forEach(key => key.classList.remove('pressed'));
            const completeMessage = document.querySelector('.test-complete-message');
            if (completeMessage) {
                completeMessage.remove();
            }
        }
    });
    createKeyboard();
});