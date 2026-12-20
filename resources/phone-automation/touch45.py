"""files/REX-touch45-<lang>.html from reports/touch45.src.html.  python3 touch45.py"""
import os, re
H = os.path.dirname(os.path.abspath(__file__)); src = open(H + '/reports/touch45.src.html', encoding='utf8').read()
TR = {  # zh: (en, fr), longest first when replacing
 'REX · 45 点短触记录': ('REX · 45-point tap record', 'REX · relevé de 45 appuis'), 'REX · 短触': ('REX · Tap test', 'REX · Appuis'),
 '重复 0 · 无效 0': ('Repeated 0 · Invalid 0', 'Répétées 0 · Invalides 0'), '请竖屏并固定浏览器工具栏': ('Hold portrait and let the browser toolbar settle', 'Tenez en portrait, barre du navigateur stable'),
 '点「校准开始」后对准圆心': ('Press “Start calibration”, then aim at the circles', 'Touchez « Démarrer l’étalonnage », puis visez les cercles'), '仅记录网页短点按，不自动判定': ('Records short taps on this page, gives no verdict', 'Enregistre les appuis courts, sans verdict'),
 '白色未命中\u3000绿色首次\u3000黄色重复': ('White: not hit. Green: first. Yellow: repeated', 'Blanc : non touché. Vert : premier. Jaune : répété'), '页面离开或尺寸变化，已停测': ('Page left or size changed, test stopped', 'Page quittée ou taille modifiée, test arrêté'),
 '本轮作废，请导出后重新校准': ('This round is void. Export it, then calibrate again', 'Série annulée. Exportez-la, puis recalibrez'), '检查固定位置及工具栏，勿切换页面': ('Check the fixture and the toolbar, stay on this page', 'Vérifiez la fixation et la barre, restez sur la page'),
 '需要支持 Pointer Events 的浏览器': ('This browser has no Pointer Events', 'Ce navigateur ne gère pas Pointer Events'), '请使用竖屏、默认缩放并增大视口': ('Use portrait, default zoom and a larger viewport', 'Passez en portrait, zoom par défaut, zone plus grande'),
 '清除当前记录并重新校准？请先导出需要保留的记录。': ('Clear this record and calibrate again? Export anything you need first.', 'Effacer ce relevé et recalibrer ? Exportez d’abord ce qu’il faut garder.'), '请按圆心 · 仅作记录，需人工复核': ('Tap the circles · Record only, review by hand', 'Touchez les cercles · Relevé seul, à vérifier'),
 ' 号 · ': (' · ', ' · '), ' ms\u3000需人工复核': (' ms, review by hand', ' ms, à vérifier'), '请先抬起触笔': ('Lift the stylus first', 'Relevez d’abord le stylet'), '请先校准': ('Calibrate first', 'Étalonnez d’abord'), '已复制 JSON': ('JSON copied', 'JSON copié'),
 '浏览器限制复制，请用导出按钮': ('Copying is blocked, use Export', 'Copie bloquée, utilisez Exporter'), '请核实 JSON 文件已保存': ('Check that the JSON file is saved', 'Vérifiez que le fichier JSON est enregistré'),
 '重新校准': ('Calibrate again', 'Recalibrer'), '校准开始': ('Start calibration', 'Démarrer l’étalonnage'), '重复 ': ('Repeated ', 'Répétées '), ' · 无效 ': (' · Invalid ', ' · Invalides '), '复制': ('Copy', 'Copier'), '导出': ('Export', 'Exporter'),
 '长按': ('long press', 'appui long'), '偏心': ('off centre', 'décentré'), '重复': ('repeated', 'répété'), '多触': ('multi-touch', 'multipoint'), '首次': ('first', 'premier'), '取消': ('cancelled', 'annulé'), '滑动': ('slide', 'glissé')}
for i, l in enumerate(('zh', 'en', 'fr')):
    s = src.replace('<head>', '<head><meta name="robots" content="noindex">', 1) if '<head>' in src else re.sub(r'(<meta charset=[^>]+>)', r'\1<meta name="robots" content="noindex">', src, count=1, flags=re.I)
    assert 'noindex' in s
    if l != 'zh':
        for k in sorted(TR, key=len, reverse=True): assert k in src, k; s = s.replace(k, TR[k][i - 1])
        s = s.replace('lang="zh-CN"', f'lang="{l}"'); assert not re.search('[\u4e00-\u9fff]', s), re.findall('.{9}[\u4e00-\u9fff]+', s)
        s = s.replace('button{', 'button{line-height:1.2;', 1)
    open(f'{H}/../../public/guides/phone-automation/files/REX-touch45-{l}.html', 'w', encoding='utf8').write(s)
