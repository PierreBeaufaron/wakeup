const currentTime = document.querySelector('h1'),
selectedTime = document.querySelector('h2'),
selectionZone = document.querySelector('.selection'),
selectMenu = document.querySelectorAll('select'),
setAlarmBtn = document.querySelector('#set-alarm');

let alarmTime,
isAlarmSet = false,
ringtone = new Audio('./files/sound.wav');

for(let i =23; i >= 0 ; i--) {
    i = i < 10 ? "0" + i : i;
    let option = `<option value="${i}">${i}</option>`;
    selectMenu[0].firstElementChild.insertAdjacentHTML("afterend", option);
}

for(let i =59; i >= 0 ; i--) {
    i = i < 10 ? "0" + i : i;
    let option = `<option value="${i}">${i}</option>`;
    selectMenu[1].firstElementChild.insertAdjacentHTML("afterend", option);
}

setInterval(() => {
    let date = new Date(),
    h = date.getHours(),
    m = date.getMinutes(),
    s = date.getSeconds();

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    currentTime.innerText = `${h}:${m}:${s}`;

    if(alarmTime == `${h}:${m}`) {
        ringtone.play();
        ringtone.loop = true;
    }
}, 1000);

function setAlarm() {
    if(isAlarmSet) {
        alarmTime = "";
        localStorage.removeItem("alarmTime");
        ringtone.pause();
        selectionZone.classList.remove('disable');
        setAlarmBtn.innerText = 'Enregistrer l\'alarme';
        return isAlarmSet = false;
    }

    let time = `${selectMenu[0].value}:${selectMenu[1].value}`;
    if(time.includes('heure') || time.includes('minute')) {
        return alert('Selectionner une heure valide svp !');
    }
    alarmTime = time;
    localStorage.setItem("alarmTime", alarmTime);
    selectedTime.innerText = alarmTime;
    isAlarmSet = true;
    selectionZone.classList.add('disable');
    setAlarmBtn.innerText = 'Annuler l\'alarme';
    
}

setAlarmBtn.addEventListener('click', setAlarm);

const savedAlarm = localStorage.getItem("alarmTime");
if (savedAlarm) {
    alarmTime = savedAlarm;
    isAlarmSet = true;
    selectedTime.innerText = alarmTime;
    selectionZone.classList.add('disable');
    setAlarmBtn.innerText = 'Annuler l\'alarme';

    const [h, m] = savedAlarm.split(":");
    selectMenu[0].value = h;
    selectMenu[1].value = m;
}

// Débloquer la sonnerie à la moindre action au rechargement de la page.
function unlockAudioOnce() {
  ringtone.play().then(() => {
    ringtone.pause();
    ringtone.currentTime = 0;
  }).finally(() => {
    document.removeEventListener('click', unlockAudioOnce);
    document.removeEventListener('keydown', unlockAudioOnce);
  });
}
document.addEventListener('click', unlockAudioOnce);
document.addEventListener('keydown', unlockAudioOnce);