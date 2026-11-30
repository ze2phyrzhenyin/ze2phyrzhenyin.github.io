---
title: "EDT · UT Capitole"
description: "Students can view class times and rooms for their programme and group, subscribe to the timetable or download it as a PDF."
date: 2026-11-30
status: active
tags: ["Python", "Django", "PostgreSQL", "JavaScript", "iCalendar"]
demo: "https://edt.zhaoyang.fr/"
cover: "/images/projects/edt-ut-capitole-en.jpg"
i18n:
  en:
    cover: "/images/projects/edt-ut-capitole-en.jpg"
    demo: "https://edt.zhaoyang.fr/#en"
    title: "EDT · UT Capitole"
    description: "Students can view class times and rooms for their programme and group, subscribe to the timetable or download it as a PDF."
    sections:
      - paragraphs:
          - "Start with your faculty and year, then choose your programme and groups. The next class and its room appear at the top. You can also browse by day or week, or switch to a list. The interface is available in French, English and Simplified Chinese, in light and dark themes. Course titles and room names keep the university’s spelling. You can download your selection as an .ics file, subscribe to a programme in your calendar or save the page for offline use."
          - "The timetable covers 17 programmes. UFR Informatique has 13, covering MIASHS (L1 to L3), MIAGE (M1 and M2) and the DU Année prépa Chine. UFR Administration et Communication adds four L3 AES tracks: ES, ES LAS, GET and GET LAS. Together they accounted for 3,051 classes on 30 November 2026. Sports classes are excluded."
          - "The collector checks one university calendar feed each hour, working through them in rotation. Each feed is read three times a day. If a feed goes offline, its last verified timetable stays available. This unofficial student service has an About page with coverage details, limitations and contact information."
          - "The timetable is a single HTML file with the B612 typeface embedded. The collector uses Python and Django to record each version in PostgreSQL. Nginx serves the published file."
  zh:
    cover: "/images/projects/edt-ut-capitole-zh.jpg"
    demo: "https://edt.zhaoyang.fr/#zh"
    title: "EDT · UT Capitole 课表"
    description: "学生可按专业和小组查看上课时间与教室，也可订阅课表或下载 PDF。"
    sections:
      - paragraphs:
          - "先选学院和年级，再选专业和小组。课表顶部会显示下一节课和教室。想看后面的课，可以按天、按周翻看，也可以切换到列表。界面支持法语、英语和简体中文，可切换深浅色。课程和教室沿用校方名称。可以把所选课表下载为 .ics 文件，在日历应用中订阅整个专业，或保存页面供离线查看。"
          - "课表收录 17 个专业。UFR Informatique 的 13 个专业包括 MIASHS 本科 L1 至 L3、MIAGE 硕士 M1 和 M2，以及 DU Année prépa Chine。UFR Administration et Communication 的 4 个专业为 L3 AES ES、L3 AES ES LAS、L3 AES GET 和 L3 AES GET LAS。2026 年 11 月 30 日共收录 3,051 节课，不含体育课。"
          - "采集程序轮流读取校方日历订阅，每小时读一条，每条每天读三次。如果其中一条临时中断，页面仍显示该订阅上次核验过的课表。这是面向学生的非官方服务。「关于本站」列出收录范围、使用限制和联系方式。"
          - "课表是一个静态 HTML 文件，内嵌 B612 字体。采集程序用 Python 和 Django 编写，每个版本保存在 PostgreSQL，发布的页面由 Nginx 提供。"
  fr:
    cover: "/images/projects/edt-ut-capitole-fr.jpg"
    demo: "https://edt.zhaoyang.fr/#fr"
    title: "EDT · UT Capitole"
    description: "Les étudiants peuvent consulter les horaires et les salles par formation et par groupe, s’abonner au calendrier ou le télécharger en PDF."
    sections:
      - paragraphs:
          - "Choisissez d’abord votre UFR et votre année, puis votre formation et vos groupes. Le prochain cours et sa salle figurent en haut de page. Vous pouvez aussi consulter la journée, la semaine ou la liste des cours. L’interface existe en français, en anglais et en chinois simplifié, en thème clair ou sombre. Les cours et les salles gardent les noms de l’université. Vous pouvez télécharger votre sélection au format .ics, ajouter une formation par abonnement à votre agenda ou enregistrer la page pour la consulter hors ligne."
          - "L’emploi du temps couvre 17 formations. L’UFR Informatique en compte 13 en licence MIASHS (de la L1 à la L3), en master MIAGE (M1 et M2) et en DU Année prépa Chine. L’UFR Administration et Communication compte quatre parcours de L3 AES : ES, ES LAS, GET et GET LAS. Au 30 novembre 2026, l’ensemble représentait 3 051 séances, hors cours de sport."
          - "Le collecteur consulte un seul flux de l’université par heure, à tour de rôle. Chaque flux est lu trois fois par jour. Si l’un des flux est indisponible, son dernier emploi du temps vérifié reste accessible. Ce service étudiant est indépendant de l’université. La rubrique « À propos » précise les formations couvertes, les limites du site et le contact."
          - "L’emploi du temps tient dans un fichier HTML avec la police B612 intégrée. Le collecteur utilise Python et Django et conserve chaque version dans PostgreSQL. Nginx sert le fichier publié."
---
