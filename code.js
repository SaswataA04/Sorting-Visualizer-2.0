/* ---------- PSEUDOCODE ---------- */
const pseudocodes = {
    bubbleSort: [
        "for i from 0 to n-1",
        " for j from 0 to n-i-2",
        "  if arr[j] > arr[j+1]",
        "   swap arr[j], arr[j+1]"
    ],
    selectionSort: [
        "for i from 0 to n-1",
        " find min index",
        " swap with i"
    ],
    insertionSort: [
        "for i from 1 to n-1",
        " key = arr[i]",
        " shift larger elements",
        " insert key"
    ]
};

/* ---------- CORE ---------- */
document.addEventListener('DOMContentLoaded', () => {

    const v = document.getElementById('visualizer');
    const genBtn = document.getElementById('generateArrayBtn');
    const insBtn = document.getElementById('insertArrayBtn');
    const startBtn = document.getElementById('startSortBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stepBtn = document.getElementById('stepBtn');
    const size = document.getElementById('sizeSlider');
    const speed = document.getElementById('speedControl');
    const algo = document.getElementById('algorithmSelect');
    const pseudo = document.getElementById('pseudocode-container');
    const input = document.getElementById('customArrayInput');

    let arr = [];
    let paused = false;
    let step = false;

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    window.delay = async (ms) => {
        while (paused && !step) await sleep(50);
        await sleep(ms);
        if (step) { step = false; paused = true; }
    };

    const render = (a, state={}) => {
        v.innerHTML = '';
        a.forEach((x,i) => {
            const b = document.createElement('div');
            b.className = 'bar ' + (state[i] || '');
            b.style.height = `${x}%`;
            b.innerHTML = `<span>${x}</span>`;
            v.appendChild(b);
        });
    };

    const showPseudo = (k,l=-1) => {
        pseudo.innerHTML = pseudocodes[k]
            .map((x,i)=>`<pre class="${i===l?'highlight-line':''}">${x}</pre>`)
            .join('');
    };

    const generate = (custom=null) => {
        arr = custom ?? Array.from({length:size.value},()=>Math.floor(Math.random()*90)+10);
        render(arr);
        showPseudo(algo.value);
    };

    /* ---------- SORTS ---------- */

    window.bubbleSort = async (a, draw, highlight, getDelay) => {
        for (let i=0;i<a.length;i++) {
            for (let j=0;j<a.length-i-1;j++) {
                highlight(2);
                draw(a,{[j]:'compare',[j+1]:'compare'});
                await delay(getDelay());
                if (a[j]>a[j+1]) {
                    [a[j],a[j+1]]=[a[j+1],a[j]];
                    highlight(3);
                    draw(a,{[j]:'swap',[j+1]:'swap'});
                    await delay(getDelay());
                }
            }
        }
    };

    window.selectionSort = async (a, draw, highlight, getDelay) => {
        for (let i=0;i<a.length;i++) {
            let min=i;
            highlight(1);
            for (let j=i+1;j<a.length;j++) {
                draw(a,{[min]:'compare',[j]:'compare'});
                await delay(getDelay());
                if (a[j]<a[min]) min=j;
            }
            [a[i],a[min]]=[a[min],a[i]];
            highlight(2);
            draw(a,{[i]:'swap'});
            await delay(getDelay());
        }
    };

    window.insertionSort = async (a, draw, highlight, getDelay) => {
        for (let i=1;i<a.length;i++) {
            let key=a[i],j=i-1;
            highlight(1);
            while (j>=0 && a[j]>key) {
                a[j+1]=a[j];
                draw(a,{[j]:'compare'});
                await delay(getDelay());
                j--;
            }
            a[j+1]=key;
        }
    };

    /* ---------- EVENTS ---------- */
    genBtn.onclick = ()=>generate();
    insBtn.onclick = ()=>generate(input.value.split(',').map(Number));
    startBtn.onclick = async ()=>{
        pauseBtn.disabled=false;
        await window[algo.value](arr,render,l=>showPseudo(algo.value,l),()=>speed.value*300);
        render(arr,Object.fromEntries(arr.map((_,i)=>[i,'sorted'])));
    };
    pauseBtn.onclick = ()=>paused=!paused;
    stepBtn.onclick = ()=>{step=true;paused=false};

    generate();
});
