# 22300118 김성진 22300121 김세진

### 프로젝트 소개
- 오픈 API에서 문제를 가져와서 풀수 있는 react 퀴즈 게임 입니다. 카테고리와 난이도를 골라 제한시간안에 문제를 풀어야하고 퀴즈가 끝나면 점수와 정답률이 나오는 프로젝트입니다.

## 주요 기능
- 원하는 퀴즈 고르기
    - Open Trivia DB의 전체 카테고리, 난이도, 5/10/20문항 중에서 선택
- 푸는 즉시 확인
    - 답을 고르면 정답은 초록, 오답은 빨강으로 바로 표시되고 타이머가 멈춤
- 정답 배우기
    - 답한 뒤 정답에 대한 Wikipedia 요약과 사진을 함께 보여줌
- 다시 도전하기
    - 설정별 최고 점수 저장, 결과 화면에서 틀린 문제만 다시 보기
- 오류 안내
    - 문제 부족, 요청 과다, 인터넷 연결 문제를 원인별로 알려주고 다시 시도 가능

## 차별성
- 정답 여부만 알려주는 일반 퀴즈와 달리, 답하는 순간 정답에 대한 Wikipedia 설명을 보여 주어 푸는 것에서 끝나지 않고 배우는 퀴즈입니다.

## 사용 기술 및 CSS Framework
- CSS Framework. Bootstrap 5.3을 사용했습니다. 퀴즈에 필요한 card, btn-group, progress, alert가 이미 있고, 기존 코드에 클래스만 더하면 되기 때문입니다. 정답(초록)·오답(빨강) 보기와 10초·5초 이하에서 색이 바뀌는 타이머는 App.css에서 직접 꾸몄습니다.
반응형. 데스크톱에서는 가운데 720px 카드, 휴대폰에서는 화면 폭에 맞춰 줄어듭니다. 보기는 Grid로 항상 한 열, 결과 화면 버튼은 Flex wrap으로 좁으면 줄을 바꿉니다.
사용자 경험. 로딩 중에는 스피너를, 오류 시에는 원인과 Try Again 버튼을 보여 줍니다. 답한 뒤에는 답을 바꿀 수 없고, 결과에서는 틀린 문제만 골라 볼 수 있습니다.

### 원본 오픈소스 출처
- [GitHub 원본](https://github.com/DonGuillotine/react-quiz-app)

### 실행 방법
- Clone the repository
- Navigate to the project directory
-  install dependencies
- Start the development server - Open your browser and visit

### 주요 변경 사항 및 Vercel URL
- 카테고리 선택 및 문제 수 추가
- 타이머 오류 개선
- [Vercel](https://week13-team-project-ten.vercel.app/)

## 팀원별 담당 기능
- 김성진
    - 퀴즈 설정, 즉시 피드백, 타이머 정지, Wikipedia 설명
- 김세진
    - 문제별 시간, README, 최고 점수, 오류 처리, Bootstrap UI

