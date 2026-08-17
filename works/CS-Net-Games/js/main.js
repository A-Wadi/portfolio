$(function () {

    // Loader ...
    $(".loader").remove();

    // Open Advanced Search ...
    $(document).on("click", ".open-advanced-search", function () {
        $(".advanced-search").fadeToggle(333);
        $(this).toggleClass("active");
    });

    $(document).mousedown(function (e) {
        var container = $(".advanced-search, .open-advanced-search");
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            $(".advanced-search").fadeOut(222);
            $(".open-advanced-search").removeClass("active");
        }
    });

    // Open Advanced Search ...
    $(document).on("click", "[key-menu]", function () {
        $(`[id-menu="${$(this).attr("key-menu")}"]`).addClass("show");
    });

    $(document).on("click", `[class*="bg"]`, function () {
        $(`[id-menu]`).removeClass("show");
        $('#main-menu').smartmenus('popupHide', true);
    });

    $(document).on("click", `.close-cart`, function () {
        $(`.cart`).removeClass("show");
    });

    // Menu 3 Levels ...

    if ($("html").attr("dir") == "ltr") {
        console.log("1");
        $('#main-menu').smartmenus({
            rightToLeftSubMenus: false
        });
    } else {
        console.log("2");
        $('#main-menu').smartmenus({
            rightToLeftSubMenus: true
        });
    }

    setTimeout(() => {
        $($($(document).find("#main-menu ul")).find(".sub-arrow")).html(`
        <svg id="icons_Q2" data-name="icons Q2" xmlns="http://www.w3.org/2000/svg" width="10.415" height="18.161" viewBox="0 0 10.415 18.161">
            <path id="Path_83048" data-name="Path 83048" d="M19.108,19.081l6.876-6.876a1.232,1.232,0,0,0-.13-1.946,1.362,1.362,0,0,0-1.751.13l-7.719,7.784a1.232,1.232,0,0,0,0,1.816L24.1,27.773a1.362,1.362,0,0,0,1.751.13,1.232,1.232,0,0,0,.13-1.946Z" transform="translate(-15.985 -10.001)" fill="#b95151"/>
        </svg>
        `)
    }, 100);


    // Btns (-) & (+) ...
    $(document).on("click", ".form .minus", function () {
        let valInput = $($(this).parent()).find("input").val();
        $($(this).parent()).find("input").val(+valInput - 1)
    });

    $(document).on("click", ".form .plus", function () {
        let valInput = $($(this).parent()).find("input").val();
        $($(this).parent()).find("input").val(+valInput + 1)
    });

    // Partners ...
    new Swiper('.swiper-partners', {
        spaceBetween: 16,
        slidesPerView: "auto",
        breakpoints: {
            1: {
                slidesPerView: 1
            },
            576: {
                spaceBetween: 30,
                slidesPerView: "auto",
            },
            992: {
                spaceBetween: 40
            },
            1400: {
                spaceBetween: 60
            }
        },
        navigation: {
            nextEl: '.swiper-partners .swiper-button-next',
            prevEl: '.swiper-partners .swiper-button-prev',
        }, autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },
    });

    // Show Password ...
    $(document).on("click", ".input .icon-eye", function () {
        let input = $($(this).parents(".input")).find("input");
        if ($(input).attr("type") == "password") {
            $(input).attr("type", "text");
        } else if ($(input).attr("type") == "text") {
            $(input).attr("type", "password");
        }
    });

    // Open Pop Up ...
    $(document).on("click", `[key-pop]`, function () {
        $("[id-pop]").removeClass("show");
        $(`[id-pop="${$(this).attr("key-pop")}"]`).addClass("show");
    });

    // Close Pop Up ...
    $(document).mousedown(function (e) {
        var container = $("[id-pop]>div");
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            $("[id-pop]").removeClass("show");
        }
    });

    // Swiper Hero Home ...

    new Swiper('.swiper-hero-home', {
        spaceBetween: 20,
        slidesPerView: 1,
        pagination: {
            clickable: true,
            el: '.swiper-hero-home .swiper-pagination',
        }, autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },
    });

    // Swiper Hero Home ...

    new Swiper('.swiper-categories', {
        spaceBetween: 20,
        slidesPerView: 1,
        breakpoints: {
            576: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 3
            },
            1200: {
                slidesPerView: 4
            },
            1400: {
                slidesPerView: 5
            }
        },
        navigation: {
            nextEl: '.swiper-categories .swiper-button-next',
            prevEl: '.swiper-categories .swiper-button-prev',
        },
    })

    // Box Product ...
    let colProduct = $(".col-product");
    for (let i = 0; i < colProduct.length; i++) {

        let linkCategory = $(colProduct[i]).children(".link-category");

        let btn = $(colProduct[i]).children(".btn-add-to-cart");
        let love = $(colProduct[i]).children(".love");
        let preview = $(colProduct[i]).children(".preview");
        let btnChoose = $(colProduct[i]).children(".btn-choose");

        let categoryProduct = $(colProduct[i]).find(".category");
        let btns = $(colProduct[i]).find(".btns");
        let top = $(colProduct[i]).find(".top");
        let imgs = $(colProduct[i]).find(".imgs");
        let boxChoose = $(colProduct[i]).find(".box-choose");

        categoryProduct.append(linkCategory);
        btns.append(btn);
        top.append(love);
        imgs.append(preview);
        boxChoose.append(btnChoose);

    }

    // Btn Add To Cart ...
    $(document).on("click", ".box-product:not(.in-cart) .btn-add-to-cart", function () {
        $($(this).parents(".box-product")).addClass("loading");
        setTimeout(() => {
            $($(this).parents(".box-product")).removeClass("loading");
            $($(this).parents(".box-product")).addClass("in-cart");
        }, 1000);
    });

    $(document).on("click", ".box-product.in-cart .btn-add-to-cart", function () {
        $($(this).parents(".box-product")).removeClass("in-cart");
        $($(this).parents(".box-product")).addClass("loading");
        setTimeout(() => {
            $($(this).parents(".box-product")).removeClass("loading");
        }, 1000);
    });

    // Btn Add To Favorite ...
    $(document).on("click", ".box-product .love", function () {
        $($(this).parents(".box-product")).toggleClass("in-favorite");
    });

    $(document).on("click", ".box-product .preview", function () {
        $($(this).parents(".box-product")).addClass("full");
        $("body").addClass("no-scroll");
    });

    $(document).on("click", ".box-product .close", function () {
        $($(this).parents(".box-product")).removeClass("full");
        $("body").removeClass("no-scroll");
    });

    $(document).on("click", ".box-product.full", function (e) {
        e.preventDefault();
    });

    // Images Product ...
    new Swiper('.imgs-product', {
        spaceBetween: 20,
        slidesPerView: 1,
        pagination: {
            clickable: true,
            el: '.imgs-product .swiper-pagination',
        },
    });

    // Slide Price ...
    $('.slide-price').each(function () {
        var el = this;
        noUiSlider.create(el, {
            start: [el.dataset.start, el.dataset.end],
            connect: true,
            tooltips: true,
            direction: $("html").attr("dir"),
            range: {
                min: [parseFloat(el.dataset.min)],
                max: [parseFloat(el.dataset.max)]
            },
        }).on('change', function (values) {
            $('[data-min="' + el.dataset.target + '"]').val(values[0])
            $('[data-max="' + el.dataset.target + '"]').val(values[1])
            $(".form-filter ").trigger('submit');
        });
    });

    // Product Page ...
    if ($(".all-imgs-products").length) {

        var productSlider = new Swiper('.product-slider', {
            spaceBetween: 16,
            centeredSlides: false,
            loop: true,
            direction: 'horizontal',
            loopedSlides: 3,
            slidesPerView: 1,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            // resizeObserver: true,
            breakpoints: {
                1: {
                    slidesPerView: 1.2,
                    centeredSlides: true,
                },
                992: {
                    slidesPerView: 1
                }
            }
        });

        var productThumbs = new Swiper('.product-thumbs', {
            // direction: vertical,
            direction: 'vertical',
            spaceBetween: 12,
            centeredSlides: true,
            loop: true,
            slideToClickedSlide: true,
            slidesPerView: 3,
            loopedSlides: 3,
            navigation: {
                nextEl: ".btns-swiper-product-thumbs .next",
                prevEl: ".btns-swiper-product-thumbs .prev",
            }
        });

        productSlider.controller.control = productThumbs;

        productThumbs[0].controller.control = productSlider;
    }

    // Input Stars ...
    let submitStars = false;
    $(document).on("mouseover", ".input-stars .stars svg", function () {
        if (!submitStars) {
            $($(this).parents(".stars")).attr("rate", $(this).attr("num-star"));
        }
    });

    $(document).on("mouseout", ".input-stars .stars", function () {
        if (!submitStars) {
            $(this).attr("rate", 0);
        }
    });

    $(document).on("click", ".input-stars .stars svg", function () {
        $($(this).parents(".stars")).attr("rate", $(this).attr("num-star"));
        $($($(this).parents(".stars")).next("input")).val($(this).attr("num-star"));
        $($(this).parents(".stars")).addClass("submitStar")
        submitStars = true;
    });

    $(document).on("click", ".clear-star", function () {
        $(".stars").attr("rate", 0);
        $($(".stars").next("input")).val(0);
        $(".stars").removeClass("submitStar")
        submitStars = false;
    });

    $(document).on("click", ".full-close", function () {
        $($(this).parent()).toggleClass("full");
        $("body").toggleClass("no-scroll");
    });

    // Filter Types Product ...
    for (var i = 0; i < $(".filter-multi-level li").length; i++) {
        let eleLi = $(".filter-multi-level li")[i];
        console.log(eleLi);
        if ($(eleLi).children("ul").length) {
            $(eleLi).addClass("has-children");
        }
    }

    for (var i = 0; i < $(".filter-multi-level input").length; i++) {
        if ($($(".filter-multi-level input")[i]).prop("checked")) {
            $($($(".filter-multi-level input")[i]).siblings("ul")).slideDown(333);
        }
    }

    $(document).on("change", ".filter-multi-level input", function () {
        if ($(this).prop("checked")) {
            $($($($(this).parent()).siblings()).children("ul")).slideUp(333);
            $($(this).siblings("ul")).slideDown(333);
        }
    });

    $(document).on("click", '.filter-multi-level li.has-children>a', function (e) {
        e.preventDefault();
        $($(this).next("ul")).slideToggle(333);
        $(this).toggleClass("active");
    });

    $(document).on("click", '.filter-multi-level li:not(.has-children)>a', function (e) {
        e.preventDefault();
        $($($($(this).parent()).siblings("li")).children("a")).removeClass("active");
        $(this).addClass("active");
    });

    $(document).on("click", ".open-filters", function () {
        $(".col-all-filters").addClass("show");
    });

    $(document).on("click", ".col-all-filters+.bg", function () {
        $(".col-all-filters").removeClass("show");
    });

    // Build Your PC ...
    $(document).on("click", ".row-products-build-pc .box-product", function (e) {
        if (e.target == $(".row-products-build-pc .box-product button")[0] || e.target == $(".row-products-build-pc .box-product button")[1] || e.target == $(".row-products-build-pc .box-product input")[0]) {
            e.preventDefault();
        }
    });

    $(document).on("click", ".profile", function () {
        $(".box-user-header").addClass("show");
    });

    $(document).mousedown(function (e) {
        var container = $(".box-user-header");
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            $(".box-user-header").removeClass("show");
        }
    });

});

document.addEventListener("DOMContentLoaded", function () {

    if ($(".body-cart").length > 0) {
        OverlayScrollbars(document.querySelectorAll(".body-cart"), {
            scrollbars: {
                autoHide: "leave",
                autoHideDelay: 300,
                dragScrolling: true,
                clickScrolling: true,
                touchSupport: true
            }
        });
    }

    if ($(".pop-up>div").length > 0) {
        OverlayScrollbars(document.querySelectorAll(".pop-up>div"), {
            scrollbars: {
                autoHide: "leave",
                autoHideDelay: 300,
                dragScrolling: true,
                clickScrolling: true,
                touchSupport: true
            }
        });
    }

});