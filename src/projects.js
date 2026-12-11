import {
    FaAndroid,
    FaJava,
    FaDatabase,
    FaReact,
    FaNodeJs,
    FaJs,
    FaHtml5,
    FaPhp,
    FaBrush,
    FaAdobe
} from 'react-icons/fa'

// FILES FOR DATA
import EmployeeData from './files/employee_data.xlsx';
import SalesData from './files/sales_table.xlsx';
import Restaurant from './files/restaurant.xlsx';
import SalesX from './files/salesx.pbix';
import Employees from './files/employees.pbix';
import Tourism from './files/tourism.pbix';
import Medical from './files/hospitalx.pbix';
import HRD_Analytics from './files/hrd_analytics.pbix';
import Car_Sales from './files/car_sales.pbix'

const web= [
    {
        id: 1,
        title: 'COVID-19 Tracker',
        info: 'My first project in Website Development.',
        image: require('./images/covid.jpg'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        description: 'Covid Updates',
        link: 'https://covidupdates.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 2,
        title: 'Quiz Pinas',
        description: 'Simple Quiz App',
        info: 'A simple quiz app about the Philippine History and also the latest.',
        image: require('./images/quiz.png'),
        languages: [
            {
                id: 1,
                icon: FaReact,
                name: "React.JS"
            },
        ],
        link: 'https://quizpinas.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 3,
        title: 'Music App',
        description: 'Favorite Songs',
        info: 'My favorite songs are in this website.',
        image: require('./images/nogsumusic.jpg'),
        languages: [
            {
                id: 1,
                icon: FaReact,
                name: "React.JS"
            },
        ],
        link: 'https://ronskie69.github.io/my-music/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 4,
        title: 'Queen Burger',
        info: 'Simple Web Design about burgers from Burger King',
        image: require('./images/queenburger.jpg'),
        languages: [
            {
                id: 1,
                icon: FaReact,
                name: "React.JS"
            },
        ],
        description: 'Inspired by Burger King',
        link: 'https://queenburger.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 5,
        title: 'Quiz Pinas 2',
        description: 'Simple Quiz App',
        info: 'Another Version of Quiz Pinas App.',
        image: require('./images/quizpinas2.png'),
        languages: [
            {
                id: 1,
                icon: FaReact,
                name: "React.JS"
            },
        ],
        link: 'https://quizpinas2.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 6,
        title: 'BFoods',
        description: 'Food Company',
        info: 'Just a simple website.',
        image: require('./images/bfoods.webp'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        link: 'https://bfoods.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 7,
        title: 'KR Photography',
        description: 'PhotoVid Company',
        info: 'Photography business website.',
        image: require('./images/kr_photography.jpg'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        link: 'https://ronskie69.github.io/krphotography/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 8,
        title: 'Kape-Ling',
        description: 'Coffee Company',
        info: 'Coffee Shop website.',
        image: require('./images/kapeling.jpg'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        link: 'https://ronskie69.github.io/kapeling',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 9,
        title: 'Kuliglig Motors',
        description: 'Motorcycle Dealer',
        info: 'Fake Motorcycle Dealer/Shop.',
        image: require('./images/showroom.jpg'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        link: 'https://ronskie69.github.io/kuliglig-motors',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 10,
        title: 'Siomai Legends',
        description: 'Siomai Shop',
        info: 'Siomai Shop',
        image: require('./images/siomai_legends.jpg'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        link: 'https://ronskie69.github.io/siomai-legends',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 11,
        title: 'Kamote Republic',
        description: 'Kamote Association',
        info: 'Satire website for Kamote Drivers, one of my very first website I created during College',
        image: require('./images/kamotex.jpg'),
        languages: [
            {
                id: 1,
                icon: FaHtml5,
                name: "HTML5"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        link: 'https://kamoterepublic.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 12,
        title: 'QuickWiki',
        description: 'Simple Wikipedia App',
        info: 'I used Wikipedia API there.',
        image: require('./images/quickwiki.jpg'),
        languages: [
            {
                id: 1,
                icon: FaReact,
                name: "React.JS"
            },
        ],
        link: 'https://quickwiki.surge.sh/',
        isLoaded: false,
        type: "Website"
    },
]

const company= [
    {
        id: 1,
        title: 'Calamba Wonders',
        info: 'Proudly developed this system for our Thesis / Capstone Project. This app is responsible for providing route to tourist spots in Calamba City, Laguna.',
        image: require('./images/cw.jpg'),
        languages: [
            {
                id: 1,
                icon: FaAndroid,
                name: "Android"
            },
            {
                id: 2,
                icon: FaJava,
                name: "Java"
            }
        ],
        description: 'Tourism App',
        link: 'https://drive.usercontent.google.com/download?id=114HjkuTXHZKF0dUwV592D5TnDYxDV-SQ&export=download&authuser=0',
        isLoaded: false,
        type: "Website"
    },
    {
        id: 2,
        title: 'Online SLVL',
        info: "Online Leave, Overtime and Undertime Filing",
        image: require('./images/e-leave.png'),
        languages: [
            {
                id: 1,
                icon: FaPhp,
                name: "PHP"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        description: 'Online SLVL/UT/OT',
        isLoaded: false,
        link: "",
        type: "Company"
    },
    {
        id: 3,
        title: 'ISO System',
        info: 'ISO 9001:2015 Internal Audit System (includes audit, policies, ordinance, performance, rating, reports, etc.)',
        image: require('./images/checklist.jpg'),
        languages: [
            {
                id: 1,
                icon: FaPhp,
                name: "PHP"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        description: 'Productivity System',
        isLoaded: false,
        link: "",
        type: 'Company'
    },
    {
        id: 4,
        title: 'EI System',
        info: 'Employee Information System (generate reports, viewing information, etc.) I have used a free bootstrap 5 template here.',
        image: require('./images/hire_resig.jpg'),
        languages: [
            {
                id: 1,
                icon: FaPhp,
                name: "PHP"
            },
            {
                id: 2,
                icon: FaJs, 
                name: "JS"
            }
        ],
        description: 'Information System',
        isLoaded: false,
        link: "",
        type: 'Company'
    },
    {
        id: 5,
        title: 'Code Generator',
        info: 'Will generate and print codes to Lazada, Shopee and Tiktok waybills.',
        image: require('./images/sku_gen.png'),
        languages: [
            {
                id: 1,
                icon: FaPhp,
                name: "PHP"
            },
            {
                id: 2,
                icon: FaJs,
                name: "JS"
            }
        ],
        description: 'SKU-Gen',
        isLoaded: false,
        link: "",
        type: 'Company'
    },
    // {
    //     id: 6,
    //     title: 'PinoyXtra',
    //     info: 'Currently practicing Laravel version 8 to improve my PHP skills.',
    //     image: require('./images/pinoyxtra.png'),
    //     languages: [
    //         {
    //             id: 1,
    //             icon: FaPhp,
    //             name: "PHP"
    //         },
    //         {
    //             id: 2,
    //             icon: FaJs,
    //             name: "JS"
    //         }
    //     ],
    //     description: 'Practice Laravel',
    //     isLoaded: false,
    //     link: "",
    //     type: 'Company'
    // },
    // {
    //     id: 6,
    //     title: 'CI4 PMS',
    //     info: 'I also have personal projects to upskill in CodeIgniter 4.  I previously created some websites using CodeIgniter 2 but I stopped due to my job.',
    //     image: require('./images/codeigniter4.png'),
    //     languages: [
    //         {
    //             id: 1,
    //             icon: FaPhp,
    //             name: "PHP"
    //         },
    //         {
    //             id: 2,
    //             icon: FaJs,
    //             name: "JS"
    //         }
    //     ],
    //     description: 'Management System',
    //     isLoaded: false,
    //     link: "",
    //     type: 'Company'
    // }
];

const graphics = [
    {
        id: 1,
        title: 'Kaskaseros',
        description: 'Graphic Design',
        info: 'I used Canva to create this.',
        image: require('./images/poster.webp'),
        languages: [
            {
                id: 1,
                icon: FaBrush,
                name: "Canva"
            }
        ],
        isLoaded: false,
        type: "Graphic",
    },
    {
        id: 2,
        title: 'Pet Service',
        description: 'Graphic Design',
        image: require('./images/pet_service.webp'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS"
            }
        ],
        isLoaded: false,
        type: "Graphic"
    },
    {
        id: 3,
        title: 'Bad Blood',
        description: 'Graphic Design',
        image: require('./images/movie_nagonus_award.webp'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS"
            }
        ],
        isLoaded: false,
        type: "Graphic"
    },
    {
        id: 4,
        title: 'Chili Cook-off',
        description: 'Graphic Design',
        image: require('./images/cookingnina.webp'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS"
            }
        ],
        isLoaded: false,
        type: "Graphic"
    },
    {
        id: 5,
        title: 'Xiomai Phone',
        description: 'Graphic Design',
        image: require('./images/phone_xiomai.webp'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS"
            }
        ],
        isLoaded: false,
        type: "Graphic"
    },
    {
        id: 6,
        title: 'Among Us Movie',
        description: 'Graphic Design',
        image: require('./images/among_us_movie.webp'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS"
            }
        ],
        isLoaded: false,
        type: "Graphic"
    },
    {
        id: 7,
        title: "90's Flashback",
        description: 'Graphic Design',
        image: require('./images/90ss.webp'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS"
            }
        ],
        isLoaded: false,
        type: "Graphic"
    },
    // {
    //     id: 8,
    //     title: "Wala lang",
    //     description: 'Figma Design',
    //     image: require('./images/figma.JPG'),
    //     languages: [
    //         {
    //             id: 1,
    //             icon: FaAdobe,
    //             name: "Adobe PS"
    //         }
    //     ],
    //     isLoaded: false,
    //     type: "Graphic"
    // },
    {
        id: 9,
        title: "Barbie & Ken",
        description: 'Collage',
        image: require('./images/barbie_collage.jpg'),
        languages: [
            {
                id: 1,
                icon: FaAdobe,
                name: "Adobe PS CS6"
            }
        ],
        isLoaded: false,
        type: "Graphic",
    },
]

// i love u so much maj, sana magkita ulit tayo someday hehehe >.< <3

const pictures= [
    {
        id: 1,
        title: "Best Presenter",
        description: 'Best Presenter - Roberts AIPMC',
        image: require('./images/best_presenter.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 2,
        title: "Guinness World Record",
        description: 'Longest Human Mattress Dominoes Representative',
        image: require('./images/guinness.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 3,
        title: "Visitor",
        description: 'IBIDEN Benchmarking',
        image: require('./images/visitor.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 4,
        title: "Cloud Automation Software",
        description: 'Cloud Automation Software Representative',
        image: require('./images/supply_chain.png'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 5,
        title: "Herald",
        description: 'Herald Dota 2',
        image: require('./images/herald.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 6,
        title: "Beach",
        description: 'Beach',
        image: require('./images/beach.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 7,
        title: "Beach",
        description: 'Beach',
        image: require('./images/beach2.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 8,
        title: "Beach",
        description: 'Beach',
        image: require('./images/beach3.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 8,
        title: "Resort",
        description: 'Resort',
        image: require('./images/resort.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 9,
        title: "Resort 2",
        description: 'Resort',
        image: require('./images/resort3.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 10,
        title: "Resort 3",
        description: 'Resort',
        image: require('./images/resort2.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 11,
        title: "Kasiyahan",
        description: 'Kasiyahan',
        image: require('./images/kasiyahan.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 12,
        title: "Kaen",
        description: 'Kaen',
        image: require('./images/kain.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 13,
        title: "Foodie",
        description: 'Foodie',
        image: require('./images/foodie.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 14,
        title: "Tao",
        description: 'Tao Lang',
        image: require('./images/tao_ako.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 15,
        title: "Pasko sa Pinas",
        description: 'Pasko sa Pinas',
        image: require('./images/xmas.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 16,
        title: "Emo",
        description: 'Emo',
        image: require('./images/emo.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 17,
        title: "Emo 2",
        description: 'Emo 2',
        image: require('./images/emo3.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 18,
        title: "Graduate Na 'Ko",
        description: 'Graduate',
        image: require('./images/grad.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 19,
        title: "Graduate Na 'Ko 2",
        description: 'Graduate 2',
        image: require('./images/grad2.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 20,
        title: "Random 1",
        description: 'Random 1',
        image: require('./images/random1.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 21,
        title: "Random 2",
        description: 'Random 2',
        image: require('./images/random2.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 22,
        title: "Random 3",
        description: 'Random 3',
        image: require('./images/random3.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 23,
        title: "Random 4",
        description: 'Random 4',
        image: require('./images/random4.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 24,
        title: "Random 5",
        description: 'Random 5',
        image: require('./images/random5.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 25,
        title: "Random 6",
        description: '6',
        image: require('./images/random6.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 26,
        title: "7",
        description: '7',
        image: require('./images/random7.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 27,
        title: "8",
        description: 'Random 8',
        image: require('./images/random8.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 28,
        title: "Random 9",
        description: '9',
        image: require('./images/random9.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 29,
        title: "Random 10",
        description: 'Random 10',
        image: require('./images/random10.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 30,
        title: "Random 11",
        description: '11',
        image: require('./images/random11.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 31,
        title: "Random 12",
        description: 'Random 12',
        image: require('./images/random12.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 32,
        title: "14",
        description: 'Random 14',
        image: require('./images/random14.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 33,
        title: "Random 13",
        description: 'Random 13',
        image: require('./images/random13.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 34,
        title: "Random 34",
        description: 'Random 34',
        image: require('./images/x1x.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 35,
        title: "Random 35",
        description: 'Random 35',
        image: require('./images/x1x2.png'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
    {
        id: 35,
        title: "Random 36",
        description: 'Random 36',
        image: require('./images/testing.jpg'),
        isLoaded: false,
        type: "Picture",
        languages: [],
        link: "",
        file: false
    },
];


const excel= [
    {
        id: 1,
        title: "Sales Report",
        description: 'Sales Report',
        image: require('./images/excel2.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: SalesData
    },
    {
        id: 2,
        title: "Employees",
        description: 'Employee Data',
        image: require('./images/excel1.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: EmployeeData
    },
    {
        id: 3,
        title: "Resto Sales",
        description: 'Restaurant',
        image: require('./images/restaurant.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: Restaurant
    },
    // {
    //     id: 4,
    //     title: "Sales",
    //     description: 'PowerBI Practice',
    //     image: require('./images/powerbi_practice.jpg'),
    //     isLoaded: false,
    //     type: "Data",
    //     languages: [],
    //     link: "",
    //     file: SalesX
    // },
    {
        id: 4,
        title: "Tourism",
        description: 'PowerBI Praktis',
        image: require('./images/tourism.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: Tourism
    },
    {
        id: 5,
        title: "Employees",
        description: 'Data Visualization',
        image: require('./images/employee_dash.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: Employees
    },
    {
        id: 6,
        title: "COVID Health",
        description: 'DAX Practice',
        image: require('./images/covidBI.png'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: Medical
    },
    {
        id: 7,
        title: "HRD Analytics",
        description: 'PowerBI Practice',
        image: require('./images/hrd_analytics.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: HRD_Analytics
    },
    {
        id: 8,
        title: "Car Sales",
        description: 'PowerBI Practice',
        image: require('./images/car_sales.jpg'),
        isLoaded: false,
        type: "Data",
        languages: [],
        link: "",
        file: Car_Sales
    },
];



export { web, graphics, company, excel, pictures }