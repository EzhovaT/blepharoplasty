//Slick slider

$(document).ready(function () {
  $(".examples-slider").slick({
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 3,
    rows: 3,
    arrows: false,
    responsive: [
      {
        breakpoint: 1366,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          rows: 2,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          rows: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          rows: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          rows: 2,
        },
      },
    ],
  });
  $(".video-reviews").slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    responsive: [
      {
        breakpoint: 1366,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  });
  $(".doctors__slider").slick({
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 2,
    arrows: true,
    dots: false,
    responsive: [
      {
        breakpoint: 1366,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  });
});

///End jQuery Calls/

//Custom-menu

const openMenuBtn = document.querySelector(".header__menu-btn"),
  page = document.querySelector(".page"),
  closeMenuBtn = document.querySelector(".header-menu__btn"),
  headerMenu = document.querySelector(".header-menu");

const isEscEvent = (e) => e.key === 'Escape' || e.key === 'Esc';

function openMenu (e) {
  headerMenu.classList.add("open");
  bodyLock();
  document.addEventListener('keydown', (e) => {
    if(isEscEvent(e)) {
      headerMenu.classList.remove("open");
      document.removeEventListener('keydown', onPlayerPopupEscKeydown);
    }
  })
  page.addEventListener('click', function closeClick (e) {
    if(!e.target.closest('.header__inner')) {
      closeMenu();
      page.removeEventListener('click', closeClick);
    }
  })
}

function closeMenu (e) {
  headerMenu.classList.remove("open");
  bodyUnLock();
}

openMenuBtn.addEventListener("click", openMenu);
closeMenuBtn.addEventListener("click", closeMenu);


//Popup
const popupCallLinks = document.querySelectorAll('.popup-call'),
 formErrors = document.getElementById("formErrors"),
 form = document.getElementById('popup__form'),
 phoneInput = form.userPhone,
 nameInput = form.userName,
 submitBtn = form.submit;
let unlock = true;

const timeout = 800;

function validateForm() {
  const isValidName = /^[А-Я][а-яё]*$/.test(nameInput.value);
  const isValidPhone = /(\+7|8)[- _]*\(?[- _]*(\d{3}[- _]*\)?([- _]*\d){7}|\d\d[- _]*\d\d[- _]*\)?([- _]*\d){6})/g.test(phoneInput.value);

  if (!isValidName || !isValidPhone) {
    const textEror = !isValidName ? 'Недопустимое имя пользователя.' : 'Неправильный номер телефона';
    formErrors.textContent = textEror;
    formErrors.style.display = "block";
  } else {
    formErrors.textContent = ''
    formErrors.style.display = "none";
    const successPopup = document.getElementById('popup-success');
    popupOpen(successPopup);
  }
}

submitBtn.addEventListener('click', validateForm)
form.addEventListener('submit', (e) => { e.preventDefault()})

if (popupCallLinks.length > 0) {
  for (let i = 0; i < popupCallLinks.length; i++) {
    const popupLink = popupCallLinks[i];
    popupLink.addEventListener('click', (e) => {
      const currentPopup = document.getElementById('popup-call');
      popupOpen(currentPopup, popupCallLinks[i].getHTML());
    })
  }
}

const popupCloseBtn = document.querySelectorAll('.close-popup');

if( popupCloseBtn.length > 0 ) {
  for (let i = 0; i < popupCloseBtn.length; i++) {
    const el = popupCloseBtn[i];
    el.addEventListener('click', (e) => {
      popupClose(el.closest('.popup'));
    })
  }
}

function popupOpen(currentPopup, btnTitle) {
  document.getElementById('popup-title').innerHTML = btnTitle;

  if(currentPopup && unlock) {
    const popupActive = document.querySelector('.popup.open');
    if (popupActive) {
      popupClose(popupActive, false);
    } else {
      bodyLock();
    }
    currentPopup.classList.add('open');
    currentPopup.addEventListener('click', (e) => {
      if(!e.target.closest('.popup__content-wrapper')) {
        popupClose(e.target.closest('.popup'));
      }
    })
  }
}

function popupClose(popupActive, doUnlock = true) {
  if (unlock) {
    popupActive.classList.remove('open');
    if (doUnlock) {
      bodyUnLock();
    }
  }
}

function bodyLock() {
  const lockPaddingValue = window.innerWidth - document.querySelector('.page__wrapper').offsetWidth + 'px';
  page.style.paddingRight = lockPaddingValue;
  page.classList.add('lock');

  unlock = false;
  setTimeout(function() {
    unlock = true;
  }, timeout);
}

function bodyUnLock() {
  setTimeout(function() {
    page.style.paddingRight = '0px';
    page.classList.remove('lock');
  }, timeout);

  unlock = false;
  setTimeout(function () {
    unlock = true;
  }, timeout);
}

document.addEventListener('keydown', (e) => {
  if(isEscEvent(e)) {
    const popupActive = document.querySelector('.popup.open');
    popupClose(popupActive);
  }
})


// Маска для ввода номера телефона

function getInputNumbersValue (input)  {
  return input.value.replace(/\D/g, '');
}

var removeLastNumbersValue = function (e) {
  var inputValue = getInputNumbersValue(e.target);
  if (e.keyCode == 8 && inputValue.length == 1) {
      e.target.value = "";
  }
}

function maskPhone (e) {
  var input = e.target,
    inputValue = getInputNumbersValue(input),
    selectionStart = input.selectionStart,
    formattedInputValue = "";

  if (input.value.length != selectionStart) {
    if (e.data && /\D/g.test(e.data)) {
      input.value = inputValue;
    }
    return;
  }

  if (["7", "8", "9"].indexOf(inputValue[0]) > -1) {
    if (inputValue[0] == "9") {
      inputValue = "7" + inputValue;
    }
      var firstSymbols = (inputValue[0] == "8") ? "8" : "+7";
      formattedInputValue = input.value = firstSymbols;

    if (inputValue.length > 1) {
      formattedInputValue += '(' + inputValue.substring(1, 4);
    }
    if (inputValue.length >= 5) {
      formattedInputValue += ')' + inputValue.substring(4, 7);
    }
    if (inputValue.length >= 8) {
      formattedInputValue += '-' + inputValue.substring(7, 9);
    }
    if (inputValue.length >= 10) {
      formattedInputValue += '-' + inputValue.substring(9, 11);
    }
  } else {
    formattedInputValue = '+' + inputValue.substring(0, 16);
  }
  input.value = formattedInputValue;
}

phoneInput.addEventListener('input', maskPhone, false);
phoneInput.addEventListener('keydown', removeLastNumbersValue);

//animation - element show

function onEntry(entry) {
  entry.forEach(change => {
    if(change.isIntersecting) {
      change.target.classList.add('element-animation_show');
    } else {
      change.target.classList.remove('element-animation_show');
    }
  });
}

let options = {threshold: [0.5]};
let observer = new IntersectionObserver(onEntry, options);
let elements = document.querySelectorAll('.element-animation');

for(let elem of elements) {
  observer.observe(elem);
}