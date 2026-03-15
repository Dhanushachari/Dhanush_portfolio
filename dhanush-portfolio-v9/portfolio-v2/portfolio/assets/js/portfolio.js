// Portfolio JS — Dhanush Achari v2 (fixed)

// ===== PRELOADER FIX =====
// Must be outside $(document).ready() so it catches the load event reliably.
// Also uses a hard fallback timeout in case load already fired (common when
// opening index.html directly from the filesystem).
function hidePreloader() {
  var $pre = $('#js-preloader');
  if ($pre.length) {
    $pre.fadeOut(500, function () { $(this).css('display', 'none'); });
  }
}

// Try catching window load
$(window).on('load', function () {
  setTimeout(hidePreloader, 600);
});

// Hard fallback — always hide after 2.5 s even if load event was missed
$(document).ready(function () {
  setTimeout(hidePreloader, 2500);
});

// ===== MAIN INIT =====
$(document).ready(function () {

  // ===== STICKY HEADER =====
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('.header-area').addClass('background-header');
    } else {
      $('.header-area').removeClass('background-header');
    }
  });

  // ===== MOBILE MENU =====
  $('.menu-trigger').on('click', function (e) {
    e.stopPropagation();
    $('.main-nav ul.nav').toggleClass('open');
    $(this).toggleClass('active');
  });
  $(document).on('click', function (e) {
    if (!$(e.target).closest('.main-nav').length) {
      $('.main-nav ul.nav').removeClass('open');
      $('.menu-trigger').removeClass('active');
    }
  });

  // ===== SMOOTH SCROLL =====
  $(document).on('click', 'a[href^="#"]', function (e) {
    var href = $(this).attr('href');
    if (!href || href === '#') return;
    var $target = $(href);
    if ($target.length) {
      e.preventDefault();
      $('html, body').stop().animate({ scrollTop: $target.offset().top - 68 }, 700);
      $('.main-nav ul.nav').removeClass('open');
      $('.menu-trigger').removeClass('active');
    }
  });

  // ===== ACTIVE NAV HIGHLIGHT =====
  $(window).on('scroll.nav', function () {
    var scrollPos = $(this).scrollTop() + 90;
    $('section[id]').each(function () {
      var id = '#' + $(this).attr('id');
      var top = $(this).offset().top;
      var bottom = top + $(this).outerHeight();
      if (scrollPos >= top && scrollPos < bottom) {
        $('.main-nav ul.nav li a').removeClass('active');
        $('.main-nav ul.nav li a[href="' + id + '"]').addClass('active');
      }
    });
  });

  // ===== SKILL BAR ANIMATION =====
  var skillsAnimated = false;
  $(window).on('scroll.skills', function () {
    if (!skillsAnimated && $('#skills').length) {
      var skillsTop = $('#skills').offset().top;
      if ($(this).scrollTop() + $(window).height() > skillsTop + 100) {
        skillsAnimated = true;
        setTimeout(function () {
          $('.skill-fill').each(function () {
            var styleAttr = $(this).attr('style') || '';
            var match = styleAttr.match(/width\s*:\s*(\d+)%/);
            if (match) {
              var targetW = match[1];
              $(this).css('width', '0');
              $(this).animate({ width: targetW + '%' }, 1400);
            }
          });
        }, 200);
      }
    }
  });

  // ===== TERMINAL LINE REVEAL =====
  var terminalRevealed = false;
  $(window).on('scroll.terminal', function () {
    if (!terminalRevealed && $('#mindset').length) {
      var mindsetTop = $('#mindset').offset().top;
      if ($(this).scrollTop() + $(window).height() > mindsetTop + 80) {
        terminalRevealed = true;
        var $lines = $('.terminal-body .t-line');
        $lines.css('opacity', 0);
        $lines.each(function (i) {
          var $line = $(this);
          setTimeout(function () {
            $line.css({ opacity: 1, transition: 'opacity 0.3s ease' });
          }, i * 90);
        });
      }
    }
  });

});
