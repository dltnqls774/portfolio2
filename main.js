document.addEventListener("DOMContentLoaded", () => {
    const btns = document.querySelectorAll(".categoryBtn");
    const sectionMap = {
        "소개": "intro",
        "프로젝트": "project",
        "기술": "skills",
        "경력": "career"
    };

    // 1. 처음엔 소개 버튼 active
    btns.forEach(btn => {
        btn.classList.toggle("active", btn.innerText.trim() === "소개");
    });

    let observerActive = true;  // 기본 활성화 상태 유지

    // 2. 클릭 시 scroll + active + observer 일시 비활성화
    btns.forEach((btn) => {
        btn.addEventListener("click", () => {
            btns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const targetId = sectionMap[btn.innerText.trim()];
            const target = document.getElementById(targetId);
            if (target) {
              observerActive = false;  // 스크롤 애니메이션 중 옵저버 비활성
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          // 애니메이션 끝난 후 다시 활성화 (대략 500ms 후)
            setTimeout(() => {
                observerActive = true;
            }, 600);
            }
        });
    });

    // 3. IntersectionObserver 설정 (threshold 0, rootMargin 중앙 기준)
    const observerOptions = {
        root: null,
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      if (!observerActive) return; // 비활성 상태면 무시

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                for (const [key, value] of Object.entries(sectionMap)) {
                    if (value === id) {
                        btns.forEach((b) => {
                            b.classList.toggle("active", b.innerText.trim() === key);
                    });
                    break;
                    }
                }
            }
        });
    }, observerOptions);

    Object.values(sectionMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });

    window.addEventListener("scroll", () => {
        if (window.scrollY === 0) {
          // 맨 위면 무조건 소개 활성화
            btns.forEach(btn => btn.classList.toggle("active", btn.innerText.trim() === "소개"));
        }
    });
});

const popup1 = document.querySelector('.openPopup1');
const popup2 = document.querySelector('.openPopup2');

popup1.addEventListener("click", () => {
    popupPage({
        projectName: "신영증권 MTS 프로젝트",
        date: "2021.11 ~ 2022.10(12개월)",
        description: "기존 사용하고 있던 MTS를 리뉴얼하여 UI/UX를 개선하고, 거래 속도와 안정성을 높여 사용자 만족도를 증가시킨 프로젝트입니다.",
        skillStack: "JAVASCRIPT, HTML, CSS, jQuery, SVN",
        sections: [
            {
                title: "공모주",
                items: ["공모주 청약/경쟁률", "공모주 청약 결과조회 및 취소"]
            },
            {
                title: "ISA",
                items: ["ISA 배당 종목 예시", "나의 ISA 계좌", "ISA 계좌 이전 신청"]
            },
            {
                title: "신탁",
                items: ["신탁 거래내역 조회", "신탁 해지예상 내역 조회"]
            },
            {
                title: "기타 화면",
                items: ["OTP 등록/해지", "OTP 사고 등록/해지", "카드(매체)사용등록", "파출 계좌 등록"]
            }
        ]
    });
});

popup2.addEventListener("click", () => {
    popupPage({
        projectName: "신영증권 ODS 프로젝트",
        date: "2022.11 ~ 2024.07(21개월)",
        description: "모바일 장비를 통해 고객과의 접점을 관리하고, 서류 작성 간소화와 편의성 향상을 통해 실시간으로 거래 처리를 지원했습니다. 맞춤형 금융 상품을 제안하고 데이터를 수집, 분석을 위한 어플리케이션을 개발했습니다.",
        skillStack: "JAVASCRIPT, HTML, CSS, jQuery, SVN",
        sections: [
            {
                title: "배당",
                items: ["배당 시뮬레이션", "배당으로 월급 받기"]
            },
            {
                title: "신탁",
                items: ["신탁 신규가입", "신탁 계약 변경", "신탁 해지예상 조회", "신탁 추가 입금"]
            },
            {
                title: "ISA",
                items: ["중개형 ISA 개설", "ISA 계좌 조회", "ISA 매매", "투자 중개형 ISA 손익통산 잔고내역 조회"]
            },
            {
                title: "기타 화면",
                items: ["AI 테마 추천", "Sherpa Book", "연금저축 연금개시"]
            }
        ]
    });
});

function popupPage({ 
    projectName, 
    date, 
    description, 
    skillStack, 
    sections = [] 
}) {
    document.body.style.overflow = "hidden";

    const overlay = document.createElement("div");
    overlay.classList.add("popupOverlay");
    overlay.style = `
        background: rgba(0,0,0,0.3);
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 101;
        display: flex;
        justify-content: center;
        align-items: center;
    `;

    const popup = document.createElement("div");
    popup.style = `
        background-color: white;
        overflow-y: auto;
        width: 500px;
        height: 700px;
        padding: 50px 30px;
        box-sizing: border-box;
        box-shadow: 7px 7px 5px rgba(0,0,0,0.2);
        position: relative;
    `;

    popup.innerHTML = `
        <p style="font-size: 30px; font-weight: bold; color: #1e293b;">${projectName}</p>
        <p class="closePopup" style="position: absolute; top: 10px; right: 20px; font-size: 24px; font-weight: bold; cursor: pointer;">X</p>
        <p style="font-size: 15px; color: #64748b;">${date}</p>

        <p style="margin-top: 20px; font-weight: bold;">상세설명</p>
        <p style="font-size: 14px;">${description}</p>

        <p style="margin-top: 10px; font-weight: bold;">사용 기술 스택</p>
        <p style="font-size: 14px;">${skillStack}</p>

        <p style="margin-top: 25px; font-weight: bold;">개발 화면</p>
        ${sections.map((section, index) => `
            <p style="margin-top: 10px;">${index + 1}. ${section.title}</p>
            <p>${section.items.map(item => `- ${item}`).join('<br>')}</p>
        `).join('')}
    `;

     // 팝업 외부 클릭 시 닫기
    overlay.addEventListener("click", () => {
        overlay.remove();
        document.body.style.overflow = "";
    });

    // 팝업 내부 클릭 시 닫힘 방지
    popup.addEventListener("click", e => e.stopPropagation());

    // 닫기 버튼 이벤트
    popup.querySelector(".closePopup").addEventListener("click", () => {
        overlay.remove();
        document.body.style.overflow = "";
    });

    overlay.appendChild(popup);
    document.querySelector(".mainPage").appendChild(overlay);

}


