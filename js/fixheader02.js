$(function(){
    $('header').each(function(){
        const $win = $(window),
                $header = $(this),
                headerOffsetTop = $header.offset().top; //header의 위치
                //console.log(headerOffsetTop)

        /* 
            width/height 모두 동일
            $.width() -> 요소가 가지고 있는 width를 반환
            $.innerWidth() -> width + padding
            $.outerWidth() -> width + padding + border
            $.outerWidth(true) -> width + padding + border + margin
        */
        //header복제
        //$.clone() -> 선택한 요소와 그 안의 모든 자식요소를 포함해서 복제
        //$.contents().clone() -> 선택한 요소의 자식요소만 선택해서 복제(주석+텍스트 포함)

        let $clone = $header.contents().clone();
        let $cloneHTML = $("<div class='header_clone'></div>")

        let wrapHeigth = $header.offset().top + $header.outerHeight(); //height + padding + border
        //console.log(wrapHeigth)

        //복제한 헤더를 삽입
        $cloneHTML.append($clone) //()안에 있는 내용 $cloneHTML 뒤에 붙인다

        //지정한 영역에 삽입 --> appendTo(요소) TO:어디에 붙일건지
        $cloneHTML.appendTo('body');

        $win.on('scroll', function(){
            //스크롤의 위치가 header가 크면
            if($win.scrollTop() > wrapHeigth){
                $cloneHTML.addClass('on')
            }else{
                $cloneHTML.removeClass('on');
            }
        })
    })
})