const slideList = document.querySelector('.card-list');
console.log(slideList);
const slides = document.querySelectorAll('.card-list li');

//1.앞/뒤 복제 슬라이드 추가
const totalSlides = slides.length+ 2;
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length-1].cloneNode(true);
slideList.append(firstClone);
slideList.prepend(lastClone);

//2.전체 width 설정
slideList.style.width = `${100*totalSlides}%`;

//3.시작위치 설정
let current = 1;
let widthGap = 100 / totalSlides;
slideList.style.transform = `translateX(-${current*widthGap}%)`;

//해당 위치로 이동하는 공통 함수
const currentGOto = (time)=>{
    slideList.style.transition = time;
    slideList.style.transform = `translateX(-${current*widthGap}%)`;
};

//4.이전버튼/다음버튼 처리

//이전버튼
const prevBtn = document.querySelector('.prev');
prevBtn.addEventListener('click',()=>{
    current--;
    currentGOto('0.5s');
});

//다음버튼
const nextBtn = document.querySelector('.next');
nextBtn.addEventListener('click',()=>{
    current++;
    currentGOto('0.5s');
});

//버튼 비활성화 함수
const disableButtons = ()=>{
    if( prevBtn ) { prevBtn.style.pointerEvents = 'none';}
    if( nextBtn ) { nextBtn.style.pointerEvents = 'none';}
}
//버튼 활성화 함수
const enableButtons = ()=>{
    if(prevBtn) {prevBtn.style.pointerEvents = 'auto';}
    if(nextBtn) {nextBtn.style.pointerEvents = 'auto';}
}

//5.버튼 클릭시 트렌시션이 끝나면 순간 점프 해야 함.
slideList.addEventListener('transitionend',()=>{
    //맨끝 (첫번째 슬라이드복제)에 도착하면 원래 첫 슬라이드로 점프
    if( current === totalSlides-1){
        current=1;
        currentGOto('none');
    }
    //맨앞 (마지막 슬라이드 복제)에 도착하면 원래 마지막 슬라이드로 점프
    if( current === 0){
        currentGOto('none');
    }
});