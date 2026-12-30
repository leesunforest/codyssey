// 공휴일 목록 (해마다 직접 고쳐야 함)
const holidays = ['2027-01-01', '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09'];

// 이해도별 복습 간격(일)
const days = { 1: 1, 2: 1, 3: 2, 4: 7, 5: 14 };

const score = Number($json.score);
if (!days[score]) throw new Error('이해도가 1~5가 아니에요: ' + $json.score);

// 한국 날짜 기준 오늘
const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
const date = new Date(today + 'T00:00:00Z');
const text = () => date.toISOString().slice(0, 10);
const isRestDay = () => [0, 6].includes(date.getUTCDay()) || holidays.includes(text());

date.setUTCDate(date.getUTCDate() + days[score]);
const planned = text();

// 평일이 나올 때까지 하루씩 미루기
while (isRestDay()) date.setUTCDate(date.getUTCDate() + 1);

return { json: { ...$json, planned, nextReview: text() } };
