$(function () {
    /* 
        .on()-이벤트 핸들러 -> 마우스, 키보드로 인한 이벤트 담는 구문
        .animate() -> 애니메이션 구문
        .fadeIn() / .fadeOut() -> 효과 구문
        .prop() -> 비디오의 속성을 바꿔줌(음소거, 컨트롤)
        .each() -> 여러 비디오를 반복처리

        -article에 마우스를 올리면 -> article의 width가 커지고, 비디오 보이기
        -article에 마우스를 벗어나면 -> width 원래대로, 비디오 숨김.
        -article를 클릭 -> 모달 열리고 전체화면으로 보여지고 영상 재생
        -modal닫기
    */
    const $modal = $('#modal'),
        $btnClose = $modal.find('.btnClose'),
        $videos = $modal.find('video');

    //각 article에 마우스 올리면
    $('article').on('mouseenter', function () {
        const $article = $(this),
            $video = $article.find('video');

        //비디오를 처음부터 재생(get=있는거 가져옴/ set=새로 세팅)
        $video.get(0).currentTime = 0; //currentTime : 재생 시간 0초부터 시작한다는 뜻
        $video.get(0).play(); //여러 목록중 0번째(1번째) 가져옴 //.get()안에 숫자는 인덱스번호이고 목록에서 데이터를 가져올 때 인덱스번호로 가져옴.

        //width 커지게
        $article.stop().animate({
            width: '22.5%',
        }, 500)
        $article.find('h4').stop().delay(250).animate({
            right: 0
        }, 500)

        $article.find('p').stop().delay(500).animate({
            right: 0
        }, 500)

        //비디오 보이기
        $video.fadeIn(1000); //1초 => 1000ms






        //마우스가 벗어나면
        $('article').on('mouseleave', function () {
            const $article = $(this),
                  $video = $article.find('video');

            //비디오멈추기
            $video.get(0).pause();

            //크기작게
            $article.stop().animate({
                width: '12.5%'
            }, 500)

            $article.find('h4, p').stop().animate({
                right: '-250px'
            }, 500)

            //비디오 숨기기
            $video.fadeOut(500)
        })
        
    })
    //클릭하면 모달열기
        $('article').on('click', function(){
            const index = $(this).index();

            //모달열기
            $modal.fadeIn(500);

            //해당하는 비디오 선택
            const $targetVideo = $videos.eq(index);

            //비디오실행할 준비
            $targetVideo.prop({
                muted: false,
                controls: true
            })
            $targetVideo.get(0).currentTime = 0;
            $targetVideo.get(0).play();

            //나머지 비디오는 숨기기
            $videos.hide();
            $targetVideo.show();
            })

            //모달닫기
            $btnClose.on('click', function(){
                $modal.fadeOut(300);
            

            //모든 비디오 멈추고 숨기기
            $videos.each(function(){
                this.pause();
                this.currentTime = 0
            }).hide().prop({
                muted: true,
                controls: false
            })
        })
})