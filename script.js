document.addEventListener("DOMContentLoaded", () => {
    const leaves = document.querySelectorAll('.leaf');
    const book = document.getElementById('book');

    // 초기 z-index 설정 (첫 페이지가 가장 위에 오도록)
    leaves.forEach((leaf, index) => {
        leaf.style.zIndex = leaves.length - index;
    });

    leaves.forEach((leaf, index) => {
        leaf.addEventListener('click', () => {
            if (!leaf.classList.contains('flipped')) {
                // 페이지를 앞으로 넘길 때
                leaf.classList.add('flipped');
                
                // 넘기는 애니메이션 중간에 z-index 변경 (자연스럽게 뒤로 가도록)
                setTimeout(() => {
                    leaf.style.zIndex = 100 + index;
                }, 300);

                // 첫 페이지를 열면 책 전체를 오른쪽으로 이동
                if (index === 0) {
                    book.style.transform = "translateX(50%) rotateX(5deg)";
                }
            } else {
                // 페이지를 다시 뒤로 넘길 때
                leaf.classList.remove('flipped');
                
                leaf.style.zIndex = leaves.length - index;

                // 첫 페이지를 닫으면 책 전체를 중앙으로 이동
                if (index === 0) {
                    book.style.transform = "translateX(0) rotateX(0)";
                }
            }
        });
    });
});