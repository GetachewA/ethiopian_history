/**
 * Ethiopian History Data - 3000 Years Compressed Into One Year
 * Time Scale: 1000 BCE - 2025 CE mapped to January 1 - December 31
 * Extended to cover modern democratic era through present day
 */

// Timeline Compression Constants
const TIMELINE_START_BC = 1000; // 1000 BCE
const TIMELINE_END_CE = 2025;   // 2025 CE (Extended to present)
const TOTAL_YEARS = TIMELINE_END_CE + TIMELINE_START_BC; // 3025 years
const COMPRESSED_DAYS = 365;    // 1 calendar year

// Helper function to convert historical year to compressed timeline date
function historicalYearToDate(year) {
    let daysFromStart;
    
    if (year < 0) {
        // BCE years
        daysFromStart = (TIMELINE_START_BC - Math.abs(year)) / TOTAL_YEARS * COMPRESSED_DAYS;
    } else {
        // CE years
        daysFromStart = (TIMELINE_START_BC + year) / TOTAL_YEARS * COMPRESSED_DAYS;
    }
    
    // Convert to month/day
    const month = Math.floor(daysFromStart / 30) + 1;
    const dayOfMonth = Math.floor(daysFromStart % 30) + 1;
    
    // Month names
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    return {
        month: months[Math.min(month - 1, 11)],
        day: dayOfMonth,
        formatted: `${months[Math.min(month - 1, 11)]} ${dayOfMonth}`
    };
}

// Historical Data Structure
const ethiopianHistory = {
    // Ancient Period (1st century - 10th century)
    ancient: {
        period: 'Ancient Period',
        dateRange: '1st - 10th century CE',
        timelineDate: 'January 1 - February 15',
        description: 'The rise and fall of the Kingdom of Aksum, one of the four great powers of the ancient world.',
        color: 'var(--regal-red)',
        kingdoms: [
            {
                name: 'Kingdom of Aksum',
                startYear: 100,
                endYear: 960,
                timelineStart: historicalYearToDate(100),
                timelineEnd: historicalYearToDate(960),
                description: 'A powerful trading empire that controlled the Red Sea trade routes and was one of the four great powers of the 3rd century.',
                significance: [
                    'One of the four great powers alongside Persia, Rome, and China',
                    'First African kingdom to mint its own currency',
                    'Center of early Christianity in Africa',
                    'Built massive stone obelisks including the 33-meter Axum Obelisk'
                ],
                rulers: [
                    {
                        name: 'King Ezana',
                        reignYears: '320-360 CE',
                        timelineDate: historicalYearToDate(340),
                        achievements: [
                            'First Christian ruler of Aksum',
                            'Adopted Christianity as state religion in 325/328 CE',
                            'Conquered Kingdom of Kush in 330 CE',
                            'Promoted Ge\'ez script and made it official language'
                        ]
                    },
                    {
                        name: 'Kaleb of Axum',
                        reignYears: '514-542 CE',
                        timelineDate: historicalYearToDate(528),
                        achievements: [
                            'Peak of Aksumite dominance in Red Sea',
                            'Invaded Himyarite Kingdom in Yemen at Byzantine request',
                            'Expanded royal title to include Hadramawt and Yemen'
                        ]
                    },
                    {
                        name: 'Ashama ibn-Abjar',
                        reignYears: '7th century CE',
                        timelineDate: historicalYearToDate(614),
                        achievements: [
                            'Granted refuge to early Muslims fleeing Mecca',
                            'First Hijra: 613-615 CE'
                        ]
                    }
                ],
                majorEvents: [
                    {
                        name: 'Conversion to Christianity',
                        year: 325,
                        timelineDate: historicalYearToDate(325),
                        description: 'King Ezana converts Aksum to Christianity, making it one of the first Christian kingdoms.',
                        significance: 'Established Christianity as the state religion, leading to the Ethiopian Orthodox Church'
                    },
                    {
                        name: 'First Hijra',
                        year: 614,
                        timelineDate: historicalYearToDate(614),
                        description: 'Early Muslims seek refuge in Aksum under Ashama ibn-Abjar.',
                        significance: 'Connection between Ethiopian and Islamic history'
                    },
                    {
                        name: 'Fall of Aksum',
                        year: 960,
                        timelineDate: historicalYearToDate(960),
                        description: 'Aksum begins decline, eventually collapsing around this time.',
                        significance: 'End of the classical Aksumite period'
                    }
                ]
            },
            {
                name: 'Queen of Sheba Legacy',
                startYear: 950,
                endYear: 1000,
                timelineStart: historicalYearToDate(950),
                timelineEnd: historicalYearToDate(1000),
                description: 'The legendary queen whose visit to King Solomon established the biblical connection to Ethiopia.',
                significance: [
                    'Foundation myth of Ethiopian monarchy',
                    'Connection to Biblical narratives',
                    'Establishes Ethiopian claim to Solomonic lineage'
                ],
                rulers: [
                    {
                        name: 'Queen of Sheba (Makeda)',
                        reignYears: 'c. 950 BCE',
                        timelineDate: historicalYearToDate(-950),
                        achievements: [
                            'Visit to King Solomon of Israel',
                            'Mother of Menelik I, first emperor of Ethiopia',
                            'Establishes Solomonic dynasty lineage'
                        ]
                    }
                ]
            }
        ],
        transitionEvents: [
            {
                name: 'Queen Gudit\'s Rise',
                year: 960,
                timelineDate: historicalYearToDate(960),
                description: 'Queen Gudit (Yodit) overthrows the last Aksumite king, Dil Na\'od, and destroys the kingdom.',
                significance: 'End of Aksumite rule, beginning of the Dark Ages in Ethiopian history',
                period: 'transition'
            }
        ]
    },

    // Zagwe Dynasty Period (10th-13th century)
    zagwe: {
        period: 'Zagwe Dynasty',
        dateRange: '1137 - 1270 CE',
        timelineDate: 'February 15 - March 15',
        description: 'A medieval dynasty known for the construction of the rock-hewn churches of Lalibela.',
        color: 'var(--gold-accent)',
        kingdoms: [
            {
                name: 'Zagwe Dynasty',
                startYear: 1137,
                endYear: 1270,
                timelineStart: historicalYearToDate(1137),
                timelineEnd: historicalYearToDate(1270),
                description: 'Medieval Agaw monarchy that ruled northern Ethiopia and Eritrea.',
                significance: [
                    'Constructed the famous rock-hewn churches of Lalibela',
                    'Maintained Christian kingdom during Islamic expansion',
                    'Capital at Lalibela inspired by Jerusalem'
                ],
                rulers: [
                    {
                        name: 'Mara Takla Haymanot',
                        reignYears: '1137-1150',
                        timelineDate: historicalYearToDate(1144),
                        achievements: [
                            'Founder of the Zagwe dynasty',
                            'Overthrew last Aksumite king Dil Na\'od',
                            'Established Christian rule in northern highlands'
                        ]
                    },
                    {
                        name: 'King Lalibela (Gebre Meskel Lalibela)',
                        reignYears: '1181-1221',
                        timelineDate: historicalYearToDate(1201),
                        achievements: [
                            'Most famous Zagwe king',
                            'Constructed rock-hewn monolithic churches',
                            'Made Lalibela capital and modeled it after Jerusalem'
                        ]
                    },
                    {
                        name: 'Yemrehana Krestos',
                        reignYears: '1221-1261',
                        timelineDate: historicalYearToDate(1241),
                        achievements: [
                            'Maintained kingdom stability',
                            'Continued church construction projects'
                        ]
                    },
                    {
                        name: 'Za-Ilmaknun/Yetbarak',
                        reignYears: '1261-1270',
                        timelineDate: historicalYearToDate(1266),
                        achievements: [
                            'Last Zagwe king',
                            'Defeated at Battle of Ansata in 1270',
                            'Death marks end of Zagwe dynasty'
                        ]
                    }
                ],
                majorEvents: [
                    {
                        name: 'Battle of Ansata',
                        year: 1270,
                        timelineDate: historicalYearToDate(1270),
                        description: 'Yekuno Amlak defeats the last Zagwe king, ending the dynasty.',
                        significance: 'End of Zagwe rule, beginning of Solomonic restoration'
                    }
                ]
            }
        ]
    },

    // Solomonic Dynasty Period (1270-1855)
    solomonic: {
        period: 'Solomonic Dynasty',
        dateRange: '1270 - 1855 CE',
        timelineDate: 'March 15 - October 30',
        description: 'The longest-ruling dynasty in Ethiopian history, claiming descent from King Solomon and the Queen of Sheba.',
        color: 'var(--event-highlight)',
        periods: [
            {
                name: 'Early Solomonic Era',
                dateRange: '1270 - 1632 CE',
                timelineDate: 'March 15 - September 15',
                description: 'Restoration of Solomonic rule with expansion and consolidation.',
                rulers: [
                    {
                        name: 'Yekuno Amlak',
                        reignYears: '1270-1285',
                        timelineDate: historicalYearToDate(1278),
                        achievements: [
                            'Founder of the Solomonic dynasty',
                            'Overthrew Zagwe dynasty at Battle of Ansata',
                            'Claimed descent from ancient Solomonic rulers',
                            'Reestablished Christian kingdom'
                        ]
                    },
                    {
                        name: 'Amda Seyon I',
                        reignYears: '1314-1344',
                        timelineDate: historicalYearToDate(1329),
                        achievements: [
                            'Significantly expanded the Ethiopian Empire',
                            'Conquered Muslim kingdoms of Damot and Hadiya',
                            'Reformed the Imperial army',
                            'First king to donate to Ethiopian community in Jerusalem'
                        ]
                    },
                    {
                        name: 'Zara Yaqob',
                        reignYears: '1434-1468',
                        timelineDate: historicalYearToDate(1451),
                        achievements: [
                            'Considered greatest ruler since Ezana',
                            'Founded Debre Berhan as new capital',
                            'Resolved Church division over Sabbath observance',
                            'Authored important theological works'
                        ]
                    },
                    {
                        name: 'Dawit II (Lebna Dengel)',
                        reignYears: '1508-1540',
                        timelineDate: historicalYearToDate(1524),
                        achievements: [
                            'Faced the Muslim invasion led by Imam Ahmad Gragn',
                            'First cannon used in Horn of Africa',
                            'Lost the Battle of Amba Sel in 1531',
                            'Died in battle near Debre Damo in 1540'
                        ]
                    },
                    {
                        name: 'Gelawdewos',
                        reignYears: '1540-1559',
                        timelineDate: historicalYearToDate(1550),
                        achievements: [
                            'Defeated and killed Imam Ahmad Gragn at Battle of Wayna Daga',
                            'Ended the Abyssinian-Adal War in 1543',
                            'Composed theological defense of Ethiopian Christianity',
                            'Resisted Jesuit missionary attempts'
                        ]
                    }
                ],
                majorEvents: [
                    {
                        name: 'Battle of Shimbra Kure',
                        year: 1529,
                        timelineDate: historicalYearToDate(1529),
                        description: 'Beginning of Ethiopian-Adal War with Imam Ahmad Gragn.',
                        significance: 'Start of devastating 14-year war that nearly destroyed Ethiopia'
                    },
                    {
                        name: 'Battle of Wayna Daga',
                        year: 1543,
                        timelineDate: historicalYearToDate(1543),
                        description: 'Gelawdewos defeats and kills Imam Ahmad Gragn.',
                        significance: 'End of the Abyssinian-Adal War, liberation of Ethiopia'
                    }
                ]
            },
            {
                name: 'Gondarine Period',
                dateRange: '1632 - 1769 CE',
                timelineDate: 'September 15 - October 15',
                description: 'Golden age with Gondar as permanent capital, art, and architecture flourished.',
                rulers: [
                    {
                        name: 'Fasilides',
                        reignYears: '1632-1667',
                        timelineDate: historicalYearToDate(1650),
                        achievements: [
                            'Founded Gondar as permanent capital in 1636',
                            'Built royal complex Fasil Ghebbi',
                            'Restored Ethiopian Orthodox Church after Catholic period',
                            'Constructed 44 churches around Lake Tana'
                        ]
                    },
                    {
                        name: 'Iyasu I (the Great)',
                        reignYears: '1682-1706',
                        timelineDate: historicalYearToDate(1694),
                        achievements: [
                            'Known for mild character and attention to religious matters',
                            'Undertook reforms affecting customs and taxation',
                            'Attempted diplomatic ties with European powers',
                            'Later canonized as saint'
                        ]
                    }
                ],
                majorEvents: [
                    {
                        name: 'Founding of Gondar',
                        year: 1636,
                        timelineDate: historicalYearToDate(1636),
                        description: 'Fasilides establishes Gondar as Ethiopia\'s third permanent capital.',
                        significance: 'Beginning of Gondarine golden age'
                    }
                ]
            },
            {
                name: 'Era of Princes (Zemene Mesafint)',
                dateRange: '1769 - 1855 CE',
                timelineDate: 'October 15 - October 30',
                description: 'Period of fragmentation with multiple regional rulers.',
                rulers: [
                    {
                        name: 'Various Regional Rulers',
                        reignYears: '1769-1855',
                        timelineDate: historicalYearToDate(1812),
                        achievements: [
                            'Period of political fragmentation',
                            'Regional princes held more power than emperors',
                            'Increased foreign influence and trade',
                            'Ethiopia largely isolated from European affairs'
                        ]
                    }
                ]
            }
        ]
    },

    // Modern Democratic Era (1855-2025)
    modern: {
        period: 'Modern Democratic Era',
        dateRange: '1855 - 2025 CE',
        timelineDate: 'October 20 - December 31',
        description: 'Unification, modernization, colonial resistance, end of monarchy, socialist period, and democratic transition.',
        color: 'var(--success-growth)',
        rulers: [
            {
                name: 'Tewodros II',
                reignYears: '1855-1868',
                timelineDate: historicalYearToDate(1862),
                achievements: [
                    'Ended the Era of Princes',
                    'Unified Ethiopia under central rule',
                    'Attempted modernization and military reforms',
                    'Commits suicide at Magdala after British Expedition'
                ]
            },
            {
                name: 'Yohannes IV',
                reignYears: '1871-1889',
                timelineDate: historicalYearToDate(1880),
                achievements: [
                    'Defended Ethiopia against Egyptian and Sudanese invasions',
                    'Maintained independence during colonial scramble',
                    'Killed in battle at Gallabat'
                ]
            },
            {
                name: 'Menelik II',
                reignYears: '1889-1913',
                timelineDate: historicalYearToDate(1901),
                achievements: [
                    'Father of Modern Ethiopia',
                    'Expanded empire to greatest historical extent',
                    'Defeated Italy at Battle of Adwa in 1896',
                    'Built Addis Ababa as new capital',
                    'Modernized Ethiopia with railways and telecommunications'
                ]
            },
            {
                name: 'Haile Selassie',
                reignYears: '1930-1974',
                timelineDate: historicalYearToDate(1952),
                achievements: [
                    'Introduced first written constitution in 1931',
                    'Abolished slavery in 1942',
                    'Led Ethiopia in League of Nations and UN',
                    'Instrumental in forming Organization of African Unity',
                    'Exiled during Italian occupation (1936-1941)',
                    'Deposed by Derg military junta in 1974'
                ]
            },
            {
                name: 'Mengistu Haile Mariam (Derg)',
                reignYears: '1977-1991',
                timelineDate: historicalYearToDate(1984),
                achievements: [
                    'Led the Derg military junta during socialist period',
                    'Implemented radical land reform ("Land to the Tiller")',
                    'Oversaw massive industrialization and literacy campaigns',
                    'Responsible for Red Terror political repression (1976-1978)',
                    'Fled Ethiopia after EPRDF victory in 1991'
                ]
            },
            {
                name: 'Meles Zenawi',
                reignYears: '1995-2012',
                timelineDate: historicalYearToDate(2004),
                achievements: [
                    'First Prime Minister of Federal Democratic Republic',
                    'Led EPRDF coalition and economic reforms',
                    'Oversaw high economic growth and infrastructure development',
                    'Negotiated Eritrean-Ethiopian border agreements'
                ]
            },
            {
                name: 'Hailemariam Desalegn',
                reignYears: '2012-2018',
                timelineDate: historicalYearToDate(2015),
                achievements: [
                    'Succeeded Meles Zenawi as Prime Minister',
                    'Continued economic development programs',
                    'Resigned amid political protests in 2018'
                ]
            },
            {
                name: 'Abiy Ahmed (Current)',
                reignYears: '2018-Present',
                timelineDate: historicalYearToDate(2022),
                achievements: [
                    'First Oromo Prime Minister',
                    'Won 2019 Nobel Peace Prize for Eritrea peace agreement',
                    'Initiated democratic reforms and released political prisoners',
                    'Founded Prosperity Party',
                    'Oversaw Tigray War (2020-2022) and peace process',
                    'Implemented economic liberalization and IMF reforms'
                ]
            }
        ],
        majorEvents: [
            {
                name: 'Battle of Adwa',
                year: 1896,
                timelineDate: historicalYearToDate(1896),
                description: 'Ethiopia defeats Italian colonial forces, maintaining independence.',
                significance: 'Major victory against European colonialism, inspired African resistance'
            },
            {
                name: 'Italian Occupation',
                year: 1936,
                timelineDate: historicalYearToDate(1936),
                description: 'Italy conquers Ethiopia after Second Italo-Ethiopian War.',
                significance: 'Temporary loss of independence, Haile Selassie goes into exile'
            },
            {
                name: 'Formation of OAU',
                year: 1963,
                timelineDate: historicalYearToDate(1963),
                description: 'Haile Selassie presides over formation of Organization of African Unity in Addis Ababa.',
                significance: 'Ethiopia becomes center of African unity and independence movements'
            },
            {
                name: 'End of Monarchy',
                year: 1974,
                timelineDate: historicalYearToDate(1974),
                description: 'Derg military junta deposes Haile Selassie and abolishes monarchy.',
                significance: 'End of 3,000-year-old monarchy, beginning of socialist period'
            },
            {
                name: 'Abolition of Feudalism',
                year: 1975,
                timelineDate: historicalYearToDate(1975),
                description: 'Derg implements "Land to the Tiller" policy, abolishing feudal land tenure.',
                significance: 'Radical social transformation and land redistribution'
            },
            {
                name: 'Red Terror Campaign',
                year: 1976,
                timelineDate: historicalYearToDate(1976),
                description: 'Mengistu launches violent campaign against political opponents.',
                significance: 'Political purges resulting in hundreds of thousands of deaths'
            },
            {
                name: 'Ogaden War',
                year: 1977,
                timelineDate: historicalYearToDate(1977),
                description: 'War with Somalia over Ogaden region, with Soviet and Cuban support.',
                significance: 'Demonstrated military capabilities and international alliances'
            },
            {
                name: '1983-85 Famine',
                year: 1984,
                timelineDate: historicalYearToDate(1984),
                description: 'Devastating famine affects millions across Ethiopia.',
                significance: 'Estimated 1+ million deaths, international humanitarian response'
            },
            {
                name: 'Fall of Derg',
                year: 1991,
                timelineDate: historicalYearToDate(1991),
                description: 'EPRDF captures Addis Ababa, ending 17 years of Derg rule.',
                significance: 'End of socialist period, beginning of federal democracy'
            },
            {
                name: 'Federal Constitution',
                year: 1995,
                timelineDate: historicalYearToDate(1995),
                description: 'New constitution establishes Federal Democratic Republic with ethnic federalism.',
                significance: 'Creation of ethno-federal system and parliamentary democracy'
            },
            {
                name: 'Eritrean Independence',
                year: 1993,
                timelineDate: historicalYearToDate(1993),
                description: 'Eritrea gains independence after referendum, reducing Ethiopian territory.',
                significance: 'Loss of Red Sea access, regional border changes'
            },
            {
                name: 'Eritrean-Ethiopian War',
                year: 1998,
                timelineDate: historicalYearToDate(1998),
                description: 'Two-year border war with Eritrea over disputed territories.',
                significance: 'High casualties and economic disruption, later resolved through mediation'
            },
            {
                name: 'Abiy Ahmed Ascends',
                year: 2018,
                timelineDate: historicalYearToDate(2018),
                description: 'First Oromo Prime Minister brings democratic reforms and peace initiatives.',
                significance: 'Beginning of current reform era and reconciliation with Eritrea'
            },
            {
                name: 'Nobel Peace Prize',
                year: 2019,
                timelineDate: historicalYearToDate(2019),
                description: 'Abiy Ahmed awarded Nobel Peace Prize for Eritrea peace agreement.',
                significance: 'International recognition of peace efforts'
            },
            {
                name: 'Tigray War Begins',
                year: 2020,
                timelineDate: historicalYearToDate(2020),
                description: 'Armed conflict erupts between federal government and TPLF in Tigray.',
                significance: 'Deadliest war of 21st century, massive humanitarian crisis'
            },
            {
                name: 'Prosperity Party Formation',
                year: 2019,
                timelineDate: historicalYearToDate(2019),
                description: 'Abiy dissolves EPRDF, forms new pan-ethnic Prosperity Party.',
                significance: 'End of ethnic-based political coalition system'
            },
            {
                name: 'Tigray War Ceasefire',
                year: 2022,
                timelineDate: historicalYearToDate(2022),
                description: 'Pretoria Agreement ends Tigray War after two years of fighting.',
                significance: 'Peace agreement but ongoing tensions and reconstruction challenges'
            },
            {
                name: 'Economic Reforms & IMF Agreement',
                year: 2023,
                timelineDate: historicalYearToDate(2023),
                description: 'Ethiopia signs $3.4 billion IMF program for economic liberalization.',
                significance: 'Major economic policy shifts including exchange rate reforms'
            },
            {
                name: 'New Regional States',
                year: 2021,
                timelineDate: historicalYearToDate(2021),
                description: 'Creation of Sidama, South West Ethiopia Peoples, and South Ethiopia regions.',
                significance: 'Expansion of federal structure to 12 regional states'
            }
        ]
    }
};

// Additional data for detailed information
const detailedData = {
    // Battle information
    battles: [
        {
            name: 'Battle of Adwa',
            date: historicalYearToDate(1896),
            description: 'Decisive Ethiopian victory that preserved Ethiopian independence during the Scramble for Africa.',
            outcome: 'Ethiopian victory, maintained independence',
            significance: 'Inspired anti-colonial movements across Africa'
        },
        {
            name: 'Battle of Wayna Daga',
            date: historicalYearToDate(1543),
            description: 'Gelawdewos defeats Imam Ahmad Gragn, ending the Abyssinian-Adal War.',
            outcome: 'Ethiopian victory, death of Imam Ahmad',
            significance: 'Saved Ethiopian Christianity from forced conversion'
        },
        {
            name: 'Ogaden War Battles',
            date: historicalYearToDate(1977),
            description: 'Ethiopian forces, supported by Soviet and Cuban troops, reclaim Ogaden region from Somalia.',
            outcome: 'Ethiopian victory, territorial restoration',
            significance: 'Demonstrated military capability with Cold War superpowers'
        },
        {
            name: 'Tigray War',
            date: historicalYearToDate(2020),
            description: 'Two-year armed conflict between federal forces and Tigray Defense Forces.',
            outcome: 'Ceasefire agreement, ongoing tensions',
            significance: 'Deadliest 21st century conflict, humanitarian crisis of massive scale'
        }
    ],

    // Architectural achievements
    architecture: [
        {
            name: 'Rock-hewn Churches of Lalibela',
            period: 'Zagwe Dynasty',
            date: historicalYearToDate(1200),
            description: 'Eleven medieval monolithic churches carved from solid rock.',
            significance: 'UNESCO World Heritage Site, architectural marvel'
        },
        {
            name: 'Fasil Ghebbi (Royal Enclosure)',
            period: 'Gondarine Period',
            date: historicalYearToDate(1636),
            description: 'Royal complex in Gondar with castles and palaces.',
            significance: 'Center of Gondarine golden age'
        },
        {
            name: 'African Union Headquarters',
            period: 'Modern Democratic Era',
            date: historicalYearToDate(2012),
            description: 'Modern headquarters complex in Addis Ababa housing the African Union.',
            significance: 'Symbol of African unity and Ethiopia\'s continental leadership'
        },
        {
            name: 'Grand Ethiopian Renaissance Dam',
            period: 'Modern Democratic Era',
            date: historicalYearToDate(2020),
            description: 'Massive hydroelectric dam on the Blue Nile River.',
            significance: 'Africa\'s largest dam project, symbol of national development'
        }
    ],

    // Religious milestones
    religion: [
        {
            name: 'Adoption of Christianity',
            period: 'Kingdom of Aksum',
            date: historicalYearToDate(325),
            description: 'King Ezana makes Christianity the state religion.',
            significance: 'Beginning of Ethiopian Orthodox Christianity'
        },
        {
            name: 'Church Autocephaly',
            period: 'Modern Era',
            date: historicalYearToDate(1959),
            description: 'Ethiopian Orthodox Church achieves independence from Egyptian Orthodox Church.',
            significance: 'Full religious independence for Ethiopia'
        },
        {
            name: 'Religious Freedom Expansion',
            period: 'Modern Democratic Era',
            date: historicalYearToDate(2018),
            description: 'Abiy Ahmed\'s reforms expand religious freedom and interfaith dialogue.',
            significance: 'Break from historical Orthodox Christian dominance in governance'
        }
    ]
};

// Export data for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ethiopianHistory,
        detailedData,
        historicalYearToDate,
        TIMELINE_START_BC,
        TIMELINE_END_CE
    };
}