const CONFIG = new Config({
  crypto: {
    coin: 'DOGE',
    currency: 'BRL',
    refreshIn: 10
  },
  overrideStorage: true, // override localStorage with fixed userconfig values
  temperature: {
    location: 'Vila Velha, Espírito Santo',
    scale: 'C'
  },
  clock: {
    format: 'h:i p',
    iconColor: '#ff7b95'
  },
  search: {
    engines: {
      g: ['https://google.com/search?q=', 'Google'],
      i: ['https://ixquick.com/do/search?q=', 'Ixquick'],
      d: ['https://duckduckgo.com/html?q=', 'DuckDuckGo'],
      y: ['https://youtube.com/results?search_query=', 'Youtube'],
      w: ['https://en.wikipedia.org/w/index.php?search=', 'Wikipedia']
    }
  },
  keybindings: {
    "t": 'todo-list',
    "s": 'search-bar'
  },
  disabled: [],
  openLastVisitedTab: false,
  tabs: [
    {
      name: 'boards',
      background_url: 'src/img/banners/bg-1.gif',
      categories: [{
        name: 'SPACE',
        links: [
          {
            name: 'Gmail',
            url: 'https://www.gmail.com'
          },
          {
            name: 'Youtube',
            url: 'https://www.youtube.com/',
            openInSameTab: true
          },
          {
            name: 'ZAP',
            url: 'https://web.whatsapp.com/',
            openInSameTab: false
          }
        ]
      },
      {
        name: 'Social',
        links: [
          {
            name: 'GPT',
            url: 'https://chatgpt.com/',
            openInSameTab: true,
          },
          {
            name: 'Perplexity',
            url: 'https://www.perplexity.ai/',
            openInSameTab: true,
          },
          
          {
            name: 'Gemini',
            url: 'https://gemini.google.com/',
            openInSameTab: true,
          }
        ]
      },
      {
        name: 'Technology',
        links: [
          {
            name: '/GC/',
            url: 'https://learndigital.withgoogle.com/ateliedigital/courses/',
            openInSameTab: true
          },
          {
            name: '/H/',
            url: 'https://online-learning.harvard.edu/catalog/',
            openInSameTab: true
          },
          {
            name: '/AWS/',
            url: 'https://aws.amazon.com/pt/training/?nc2=sb_tc',
            openInSameTab: true
          },
          {
            name: '/GIT/',
            url: 'https://github.com/Arthurcn96',
            openInSameTab: true
          },
          {
            name: '/MG/',
            url: 'https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet/',
            openInSameTab: true
          },
          {
            name: '/AI/',
            url: 'https://learning.edx.org/course/course-v1:HarvardX+PH125.8x+1T2022/home',
            openInSameTab: true
          }
        ]
      },
      {
        name: 'Fun',
        links: [
          {
            name: '/hbo/',
            url: 'https://play.hbomax.com/login',
            openInSameTab: true
          },
          {
            name: '/prime/',
            url: 'https://www.primevideo.com',
            openInSameTab: true
          },
          {
            name: '/wg/',
            url: 'https://www.4chan.org/wg/',
            openInSameTab: true
          },
          {
            name: '/fgr/',
            url: 'http://fitgirl-repacks.site',
            openInSameTab: true
          }
        ]
      },
      ]
    },
    {
      name: 'Trabalho',
      background_url: 'src/img/banners/bg-2.gif',
      categories: [
        {
          name: 'Trabalho',
          links: [
            {
              name: 'Ponto',
              url: '/',
              icon: 'clock',
              icon_color: '#59CBE0'
            },
          ]
        },
        {
          name: 'UFES',
          links: [
            {
              name: 'Portal',
              url: 'https://aluno.ufes.br',
            },
            {
              name: 'Classroom',
              url: 'https://dev.to'
            },
            {
              name: 'Biblioteca',
              url: 'http://acervo.bc.ufes.br/biblioteca/index.php',
            }
          ]
        },
        {
          name: 'Curso',
          links: [
            {
              name: 'Santander',
              url: 'https://selecao.letscode.com.br/curso-digital/e44a37c9-4389-46c4-9763-a64adc6d01bf?uuid=058e9ade-9dfd-4e7c-aade-a968886986f1',
              icon: 'mailbox',
              icon_color: '#c06367'
            },
            {
              name: 'Pluralsight',
              url: 'https://app.pluralsight.com/library',
            },
            {
              name: 'Udemy',
              url: 'https://www.udemy.com/home/my-courses/learning/',
            },
            {
              name: 'Fiap',
              url: 'https://on.fiap.com.br/local/nanocourses/index.php',
            }
          ]
        },
        {
          name: 'Cores',
          links: [
            {
              name: 'CM',
              url: 'http://colormind.io/',
            },
            {
              name: 'CH',
              url: 'https://colorhunt.co'
            },
            {
              name: 'COO',
              url: 'https://coolors.co/generate'
            },
            {
              name: 'CG',
              url: 'https://webgradients.com'
            },
            {
              name: 'CGA',
              url: 'https://www.gradient-animator.com',
            }
          ]
        },
      ]
    },
    {
      name: 'music',
      background_url: 'src/img/banners/bg-3.gif',
      categories: [
        {
          name: 'music services',
          links: [
            {
              url: 'https://soundcloud.com/',
              icon: 'brand-soundcloud',
              icon_color: '#c57750'
            },
            {
              url: 'https://youtu.be/',
              icon: 'brand-youtube',
              icon_color: '#996767'
            },
            {
              url: 'https://r-a-d.io/',
              icon: 'radio'
            },
          ]
        },
        {
          name: 'music boards',
          links: [
            {
              name: '/music/',
              url: 'https://lainchan.org/music/',
              icon: 'disc'
            },
            {
              name: '/mu/',
              url: 'https://boards.4channel.org/mu/',
            }
          ]
        },
        {
          name: 'Youtube Playlists',
          links: [
            {
              name: 'lofi',
              url: 'https://www.youtube.com/watch?v=5qap5aO4i9A'
            },
            {
              name: 'Spacetrip',
              url: 'https://www.youtube.com/watch?v=iyJePWXl8Po&list=RDiyJePWXl8Po&start_radio=1&t=5'
            },
            {
              name: '19th',
              url: 'https://www.youtube.com/watch?v=XCuubIKo7Ag'
            },
            {
              name: 'Classic',
              url: 'https://www.youtube.com/watch?v=wO034mn9emk'
            }
          ]
        }
      ]
    }]
});
