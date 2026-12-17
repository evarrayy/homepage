const translations = {
    ru: {
      literally_me: "буквально яяяяя (づ ◕‿◕ )づ",
      about_me: "егорка, 15, просто дурачок :Р<br>я линуксоид (i use arch btw), селфхостер, перепрошиваю всякие устройства и пишу код. Обожаю фотографировать и ретро девайсики :3<br>а еще я:",
      playing: "играю -> ",
      communicating: "общаюсь -> ",
      long_text_about: "в свободное время от учебы пью чай и занимаюсь фигней, смотрю аниме и пробую разные хобби (зачастую связанные с компьютерами). возможно я займусь саморазвитием... возможно...",
      this_page_about: "а эта страничка будет дальше развиваться (внизу таймер, с момента создания)",
      lovely: "(´°̥̥̥̥̥̥̥̥ω°̥̥̥̥̥̥̥̥｀) Любимое",
      color: "цвет — ",
      drink: "напиток — ",
      music: "музыка —  ",
      pink: "розовый",
      tea: "чай",
      grob: "гр.об",
      pl: "яп — хз",
      devices: "по девайсам:",
      phone: "телефон - ",
      pc: "компьютер (potato) - ",
    server: "сервер - ",
    index_hi: 'приветиик~~<br>егорка, <span id="age">15.000000</span> лет, энтузиаст, линуксоид. занимаюсь фигней люблю котиков <span class="maroon-p">мяу мяу</span>'
    },

  en: {
  // я хз чо делать, сюда надо вот версию английскую, сверху версия русскоязычкая, да я ленивый, а ну еще теги типа <br> системные, их оставляй
      literally_me: "literally meeeee (づ ◕‿◕ )づ",
      about_me: "Egorka, 15, silly :Р<br>I'm a linux geek (i use arch btw), self-hoster, love tinkering with devices and writing code. I love taking photos and retro devices :3<br>also I'm:",
      playing: "playing -> ",
      communicating: "talking -> ",
      long_text_about: "in my free time from school I like drinking tea and screwing around, I love watching anime and trying out different hobbies (mostly they're associated with computers). maybe i'll try self-improvement... maybe...",
      this_page_about: "this page will evolve into something later on (there's a timer on the bottom from the moment this site was created)",
      lovely: "(´°̥̥̥̥̥̥̥̥ω°̥̥̥̥̥̥̥̥｀) Favourite",
      color: "color — ",
      drink: "drink — ",
      music: "music —  ",
      pink: "pink",
      tea: "tea",
      grob: "gr.ob",
      pl: "pl — idk",
      devices: "Devices:",
      phone: "phone - ",
      pc: "PC (a potato) - ",
    server: "server - ",
    index_hi: 'hiiiiiiii~~<br>Egorka, <span id="age">15.000000</span> yrs old, enthusiast, linux geek. love screwing around and cats <span class="maroon-p">meow meow</span>'
    }
};
let currentLang = localStorage.getItem("lang") || "ru";

function setLanguage(lang) {
    if (!translations[lang]) return;

    currentLang = lang;
    localStorage.setItem("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    document.documentElement.lang = lang;
}

document.addEventListener("DOMContentLoaded", () => {
    setLanguage(currentLang);
});
