---
title: "EDT · UT Capitole"
description: "Timetables for 13 programmes of the UFR Informatique at Université Toulouse Capitole, shown by TD and English group; read every hour from the timetables the school publishes"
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
    description: "Timetables for 13 programmes of the UFR Informatique at Université Toulouse Capitole, shown by TD and English group; read every hour from the timetables the school publishes"
    sections:
      - paragraphs:
          - "A student picks a year, a programme and their TD and English groups; the page then shows their own timetable in day, week and list views. The top of the page gives the next class, its room and the time left. The interface is in French, English and Simplified Chinese, in a light and a dark theme; course names and rooms keep the school’s spelling. The timetable can be downloaded as an .ics file, a whole programme can be subscribed to from a calendar app, and the page can be saved as an offline copy."
          - "The page covers 13 programmes of the UFR Informatique: the MIASHS licence from L1 to L3, the MIAGE master in M1 and M2, and the DU Année prépa Chine. On 30 November 2026 that was 1,946 classes. Sports classes are not included. It is not an official service of the university. Once an hour, a collector reads the ADE calendar subscriptions the school publishes; when the source is down, it keeps the last verified timetable."
          - "The page is a single static HTML file that loads nothing from the network; the B612 typeface is embedded in it. The collector is written in Python with Django and records each version in PostgreSQL. The file is served by nginx."
  zh:
    cover: "/images/projects/edt-ut-capitole-zh.jpg"
    demo: "https://edt.zhaoyang.fr/#zh"
    title: "EDT · UT Capitole 课表"
    description: "图卢兹 UT Capitole 大学 UFR Informatique 13 个专业的课表，按自己的 TD 组和英语组查看；每小时读取一次学校发布的课表"
    sections:
      - paragraphs:
          - "学生选年级和专业，再选自己的 TD 组和英语组，页面显示本人的课表，有日、周、列表三种视图。顶部是下一节课的教室和剩余时间。界面有法语、英语和简体中文，浅色和深色两种外观；课程名称和教室沿用学校的原文。课表可以下载成 .ics 文件，也可以在日历应用里订阅整个专业，页面还可以存一份离线副本。"
          - "收录 Université Toulouse Capitole 的 UFR Informatique 13 个专业：MIASHS 本科 L1 到 L3、MIAGE 硕士 M1 和 M2，以及 DU Année prépa Chine。2026 年 11 月 30 日共 1,946 节课，不含体育课。它不是学校的官方服务。采集程序每小时读取一次学校发布的 ADE 日历订阅，来源中断时保留上一次核验过的课表。"
          - "页面是一个静态 HTML 文件，不从网络加载任何资源，B612 字体内嵌在文件里。采集程序用 Python 和 Django 编写，每个版本记录在 PostgreSQL。文件由 nginx 提供。"
  fr:
    cover: "/images/projects/edt-ut-capitole-fr.jpg"
    demo: "https://edt.zhaoyang.fr/#fr"
    title: "EDT · UT Capitole"
    description: "Emplois du temps de 13 formations de l’UFR Informatique de l’Université Toulouse Capitole, par groupe de TD et d’anglais ; relevés chaque heure dans ceux que publie l’université"
    sections:
      - paragraphs:
          - "L’étudiant choisit son année et sa formation, puis ses groupes de TD et d’anglais ; la page affiche alors son emploi du temps en vues jour, semaine et liste. En haut figurent le prochain cours, sa salle et le temps restant. L’interface existe en français, en anglais et en chinois simplifié, en thème clair et en thème sombre ; les intitulés des cours et les salles gardent la graphie de l’université. L’emploi du temps se télécharge en fichier .ics, une formation entière se suit par abonnement depuis une application d’agenda, et la page s’enregistre pour une consultation hors ligne."
          - "La page couvre 13 formations de l’UFR Informatique : la licence MIASHS de la L1 à la L3, le master MIAGE en M1 et en M2, et le DU Année prépa Chine. Au 30 novembre 2026, cela représentait 1 946 cours. Les cours de sport n’y figurent pas. Ce n’est pas un service officiel de l’université. Une fois par heure, un collecteur lit les abonnements ADE que publie l’université ; quand la source ne répond pas, il garde le dernier emploi du temps vérifié."
          - "La page est un seul fichier HTML statique qui ne charge rien depuis le réseau ; la police B612 y est intégrée. Le collecteur est écrit en Python avec Django et enregistre chaque version dans PostgreSQL. Le fichier est servi par nginx."
---
