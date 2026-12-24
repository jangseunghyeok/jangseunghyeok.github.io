import type { PortfolioData } from '../types/portfolio';

/**
 * 포트폴리오 전체 콘텐츠 데이터 파일
 * -------------------------------------------------------------
 * 추후 실제 내용을 채울 때 이 파일만 수정하면 전체 페이지에
 * 자동으로 반영됩니다.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: '이름 입력',
    englishName: 'Mobile App Developer',
    role: 'React Native · Mobile App Developer',
    headline: '여기에 나를 대표하는 핵심 한 줄 소개를 작성하세요.',
    bio: '크로스플랫폼(React Native)과 iOS·Android 네이티브 역량을 바탕으로, 초기 아키텍처 설계부터 스토어 배포·운영까지 안정적인 모바일 프로덕트를 만드는 개발자입니다. (추후 실제 소개 문구로 교체)',
    location: 'Seoul, South Korea',
    email: 'your.email@example.com',
    githubUrl: 'https://github.com/jangseunghyeok',
    blogUrl: '',
    resumeUpdatedAt: 'YYYY.MM',
  },

  metrics: [
    { label: '총 경력', value: '5년+', countTo: 5, suffix: '년+', sublabel: 'Mobile App 개발 (예시)' },
    { label: '출시·운영 앱', value: '6개', countTo: 6, suffix: '개', sublabel: 'iOS & Android (예시)' },
    { label: '주요 도메인', value: 'Fintech · Global', sublabel: '도메인 요약' },
    { label: '핵심 역량', value: 'RN + Native', sublabel: 'Swift · Kotlin' },
  ],

  approaches: [
    {
      title: '확장 가능한 앱 아키텍처',
      description:
        '기능 단위 모듈화와 명확한 책임 분리를 통해 팀이 커져도 유지보수하기 쉬운 코드베이스를 설계합니다. (예시 문구)',
      tags: ['Architecture', 'TypeScript', 'Modularization'],
    },
    {
      title: '네이티브 수준의 사용자 경험',
      description:
        '크로스플랫폼의 한계를 네이티브 모듈 연동과 렌더링 성능 최적화로 보완하여 매끄러운 UX를 구현합니다. (예시 문구)',
      tags: ['iOS / Android Native', 'Performance', 'UX'],
    },
    {
      title: '안정적인 배포 및 운영 자동화',
      description:
        '환경 분리, 모니터링, OTA 핫픽스 및 스토어 심사 대응 체계를 구축해 장애 대응 속도를 높입니다. (예시 문구)',
      tags: ['Release', 'OTA', 'Monitoring'],
    },
  ],

  publishedApps: [
    {
      id: 'app-1',
      name: '앱 이름 #1',
      category: '핀테크 · 글로벌',
      summary: '출시 앱의 핵심 기능을 1~2줄로 간결하게 소개하는 영역입니다.',
      platforms: ['iOS', 'Android'],
      status: '운영 중',
      iconText: 'A1',
      iconBgClass: 'from-blue-600 to-indigo-600',
      appStoreUrl: '#',
      playStoreUrl: '#',
      projectAnchorId: 'project-1',
    },
    {
      id: 'app-2',
      name: '앱 이름 #2',
      category: '금융 · 해외송금',
      summary: '출시 앱의 핵심 기능을 1~2줄로 간결하게 소개하는 영역입니다.',
      platforms: ['iOS', 'Android'],
      status: '신규 구축',
      iconText: 'A2',
      iconBgClass: 'from-emerald-600 to-teal-600',
      appStoreUrl: '#',
      playStoreUrl: '#',
      projectAnchorId: 'project-2',
    },
    {
      id: 'app-3',
      name: '앱 이름 #3',
      category: '비즈니스 · 세무',
      summary: '출시 앱의 핵심 기능을 1~2줄로 간결하게 소개하는 영역입니다.',
      platforms: ['iOS', 'Android'],
      status: '운영 경험',
      iconText: 'A3',
      iconBgClass: 'from-amber-500 to-orange-600',
      projectAnchorId: 'project-3',
    },
  ],

  careers: [
    {
      company: '회사명 #1',
      role: 'Mobile App Developer · 소속 팀명',
      period: 'YYYY.MM - 현재',
      summary: '해당 회사에서 담당한 주요 프로덕트 및 핵심 역할을 1~2줄로 요약합니다.',
      projectIds: ['project-1', 'project-2', 'project-3'],
    },
    {
      company: '회사명 #2',
      role: 'Mobile App Developer · 소속 팀명',
      period: 'YYYY.MM - YYYY.MM',
      summary: '이전 회사에서 담당한 주요 프로덕트 및 핵심 역할을 1~2줄로 요약합니다.',
      projectIds: ['project-4'],
    },
  ],

  projects: [
    {
      id: 'project-1',
      title: '프로젝트 #1 제목 입력',
      subtitle: '서비스 한 줄 설명 (예: 글로벌 금융·여행 통합 앱)',
      company: '회사명 #1',
      period: 'YYYY.MM - 현재',
      role: '앱 개발 · 아키텍처 설계 · 배포 운영',
      team: '앱 N명 · 백엔드 N명 · 디자인 N명',
      summary:
        '프로젝트의 목적과 본인이 맡은 핵심 책임을 2~3줄로 요약해 작성하는 영역입니다. 이력서에서 #project-1 앵커로 바로 이동할 수 있습니다.',
      techStack: ['React Native', 'TypeScript', 'iOS Native', 'Android Native', 'Firebase'],
      highlights: [
        '핵심 구현 사항 1 — 가장 강조하고 싶은 기능을 한 문장으로 요약합니다.',
        '핵심 구현 사항 2 — 네이티브 연동, 보안, 성능, 다국어 등 기술적 강점을 적습니다.',
        '핵심 구현 사항 3 — 배포 파이프라인, 스토어 운영 또는 대규모 업그레이드 경험을 적습니다.',
      ],
      details: [
        {
          heading: '주요 구현 내용',
          items: [
            '세부 구현 내용 A',
            '세부 구현 내용 B',
            '세부 구현 내용 C',
          ],
        },
        {
          heading: '기술적 고민 및 개선',
          items: [
            '개선 사례 1 — 어떤 이슈가 있었고 어떻게 해결했는지 간결하게 기록합니다.',
            '개선 사례 2',
          ],
        },
      ],
      impact: [
        '성과 지표 1 (예: 주요 화면 렌더링 성능 개선 또는 배포 리드타임 단축)',
        '성과 지표 2 (예: 다국어 확장 및 정식 릴리즈 안정적 운영)',
      ],
    },
    {
      id: 'project-2',
      title: '프로젝트 #2 제목 입력',
      subtitle: '서비스 한 줄 설명 (예: 글로벌 핀테크 신규 앱 구축)',
      company: '회사명 #1',
      period: 'YYYY.MM - YYYY.MM',
      role: '신규 앱 초기 구축 · 핵심 플로우 개발',
      team: '앱 N명 · 백엔드 N명',
      summary:
        '신규 서비스의 초기 세팅부터 핵심 비즈니스 플로우 구현까지의 역할을 요약하는 영역입니다.',
      techStack: ['React Native', 'TypeScript', 'RESTful API', 'Security'],
      highlights: [
        '초기 아키텍처 설계 및 공통 디자인 시스템·환경별 빌드 구성',
        '핵심 비즈니스 도메인 및 비대면 본인확인·보안 프로세스 구현',
        '멀티 디바이스 및 최신 OS 대응, 버전 업그레이드 수행',
      ],
      details: [
        {
          heading: '주요 구현 내용',
          items: [
            '세부 구현 내용 A',
            '세부 구현 내용 B',
          ],
        },
      ],
      impact: ['성과 요약 항목을 여기에 추가합니다.'],
    },
    {
      id: 'project-3',
      title: '프로젝트 #3 제목 입력',
      subtitle: '서비스 한 줄 설명 (예: 소상공인 비즈니스 관리 앱)',
      company: '회사명 #1',
      period: 'YYYY.MM - YYYY.MM',
      role: '신규 기능 개발 · 유지보수 · 배포 운영',
      summary:
        '기존 상용 서비스의 핵심 기능 확장, 안정화 및 스토어 운영 경험을 요약하는 영역입니다.',
      techStack: ['React Native', 'TypeScript', 'CodePush', 'Fastlane'],
      highlights: [
        '신규 핵심 기능 화면 및 API 연동 개발',
        '데이터 시각화 대시보드 및 외부 기관 연동 기능 유지보수',
        '무중단 핫픽스 배포 및 스토어 릴리즈 관리',
      ],
      details: [
        {
          heading: '주요 구현 내용',
          items: ['세부 구현 내용 A', '세부 구현 내용 B'],
        },
      ],
    },
    {
      id: 'project-4',
      title: '이전 프로젝트 #4 제목 입력',
      subtitle: '서비스 한 줄 설명 (예: 헬스케어 / 모빌리티 앱)',
      company: '회사명 #2',
      period: 'YYYY.MM - YYYY.MM',
      role: '앱 개발 · 네이티브 모듈 연동 · 스토어 배포',
      summary:
        '이전 경력의 대표 프로젝트를 요약하는 영역입니다. 필요에 따라 프로젝트 카드를 자유롭게 추가하거나 삭제할 수 있습니다.',
      techStack: ['React Native', 'TypeScript', 'WebView', 'Kotlin', 'Swift'],
      highlights: [
        '핵심 기능 1 요약',
        '핵심 기능 2 요약',
        '스토어 배포 및 운영 관리',
      ],
      details: [
        {
          heading: '주요 구현 내용',
          items: ['세부 구현 내용 A', '세부 구현 내용 B'],
        },
      ],
    },
  ],

  deepDives: [
    {
      id: 'deep-1',
      category: 'Architecture / Upgrade',
      title: '트러블슈팅 / 기술 심화 사례 #1 (예: 대규모 버전 업그레이드 또는 OTA 구축)',
      projectName: '프로젝트 #1',
      problem:
        '어떤 기술적 제약이나 운영상 문제가 발생했는지 구체적으로 작성하는 영역입니다.',
      analysis:
        '문제의 근본 원인을 어떻게 진단하고 어떤 선택지들을 비교 검토했는지 작성합니다.',
      solution:
        '최종적으로 선택한 해결 전략과 구현 포인트를 간결하게 정리합니다.',
      result:
        '해결 후 달라진 정량적/정성적 결과(크래시 감소, 배포 시간 단축 등)를 작성합니다.',
      tags: ['React Native', 'Native Patch', 'Release'],
    },
    {
      id: 'deep-2',
      category: 'Native / Performance',
      title: '트러블슈팅 / 기술 심화 사례 #2 (예: 실시간 네이티브 연동 또는 성능 최적화)',
      projectName: '프로젝트 #1',
      problem: '발생한 성능 저하 또는 네이티브 기능 연동 과제를 작성합니다.',
      analysis: '프로파일링 또는 구조 분석을 통해 파악한 병목/원인을 작성합니다.',
      solution: '네이티브 모듈 구현 또는 렌더링/메모리 최적화 방식을 작성합니다.',
      result: '개선된 체감 UX 및 안정성 지표를 작성합니다.',
      tags: ['iOS Swift', 'Android Kotlin', 'Optimization'],
    },
    {
      id: 'deep-3',
      category: 'Security / UX',
      title: '트러블슈팅 / 기술 심화 사례 #3 (예: 금융 보안 강화 및 멀티 폼팩터 대응)',
      projectName: '프로젝트 #2',
      problem: '금융 보안 심사 요구사항 또는 디바이스 호환성 이슈를 작성합니다.',
      analysis: '발생 조건과 영향을 받는 OS/디바이스 범위를 정리합니다.',
      solution: '보안 모듈 적용 및 레이아웃/카메라 대응 구조를 설명합니다.',
      result: '보안 점검 통과 및 다양한 단말에서의 안정적 동작 확보 결과를 작성합니다.',
      tags: ['Security', 'OCR / Camera', 'Multi-Device'],
    },
  ],

  skills: [
    {
      category: 'Mobile & Frontend',
      items: ['React Native', 'React', 'TypeScript', 'JavaScript'],
    },
    {
      category: 'Native',
      items: ['iOS (Swift / Objective-C)', 'Android (Kotlin / Java)', 'Native Module Bridge'],
    },
    {
      category: 'State & Data',
      items: ['TanStack Query', 'Jotai', 'Recoil', 'Redux', 'Axios', 'RESTful API'],
    },
    {
      category: 'DevOps & Monitoring',
      items: ['Firebase', 'Sentry', 'Google Analytics', 'OTA (CodePush)', 'Fastlane', 'GitHub Actions'],
    },
    {
      category: 'Tools & Collaboration',
      items: ['Git / GitHub / GitLab', 'Xcode', 'Android Studio', 'Figma', 'Jira / Confluence'],
    },
  ],
};

