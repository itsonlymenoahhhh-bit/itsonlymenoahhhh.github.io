const scrollStage = document.getElementById('scrollStage');
const routeLine = document.getElementById('routeLine');
const calcBadge = document.getElementById('calcBadge');

const pins = [
    document.getElementById('pin1'),
    document.getElementById('pin2'),
    document.getElementById('pin3'),
    document.getElementById('pin4')
];

const words = [
    document.getElementById('word1'), // 쉽게
    document.getElementById('word2'), // 거리를
    document.getElementById('word3')  // 재보세요
];

const cards = [
    document.getElementById('card1'),
    document.getElementById('card2'),
    document.getElementById('card3')
];

// 선 전체 길이 계산 후 숨김 처리
const totalLength = routeLine.getTotalLength();
routeLine.style.strokeDasharray = totalLength;
routeLine.style.strokeDashoffset = totalLength;

window.addEventListener('scroll', () => {
    // 1. 페이지 전체 스크롤에 따라 배경이 검정(0%) -> 은은한 다크네이비(15%)로 밝아짐
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pageProgress = Math.max(0, Math.min(1, window.scrollY / totalScrollable));
    const lightness = (pageProgress * 15).toFixed(2);
    document.documentElement.style.setProperty('--bg-lightness', `${lightness}%`);

    // 2. 메인 무대 진행률 (0.0 ~ 1.0)
    const rect = scrollStage.getBoundingClientRect();
    const stageScrollable = scrollStage.offsetHeight - window.innerHeight;
    let progress = -rect.top / stageScrollable;
    progress = Math.max(0, Math.min(1, progress));

    // 최단거리 선 그리기
    routeLine.style.strokeDashoffset = totalLength * (1 - progress);

    // 핑 순차 등장
    pins[0].classList.toggle('active', progress > 0.05);
    pins[1].classList.toggle('active', progress > 0.30);
    pins[2].classList.toggle('active', progress > 0.60);
    pins[3].classList.toggle('active', progress > 0.85);

    // 상태 배지 업데이트
    if (progress < 0.05) {
        calcBadge.textContent = '주소 배열 대기 중...';
    } else if (progress < 0.85) {
        const km = (progress * 15.8).toFixed(1);
        calcBadge.textContent = `최단 경로 연산 중... (${km} km)`;
    } else {
        calcBadge.textContent = '최단거리 탐색 완료! (총 13.5 km)';
    }

    // 오른쪽 롤링 텍스트 & 아이콘 카드 역동적 등장
    updateRightPanel(progress);
});

function updateRightPanel(p) {
    words.forEach(w => w.classList.remove('in', 'out'));

    if (p >= 0.05 && p < 0.35) {
        words[0].classList.add('in');
    } else if (p >= 0.35 && p < 0.68) {
        words[0].classList.add('out');
        words[1].classList.add('in');
    } else if (p >= 0.68) {
        words[0].classList.add('out');
        words[1].classList.add('out');
        words[2].classList.add('in');
    }

    // 아이콘 부가 설명 카드 순차 슬라이드 인
    cards[0].classList.toggle('show', p >= 0.12);
    cards[1].classList.toggle('show', p >= 0.42);
    cards[2].classList.toggle('show', p >= 0.72);
}
