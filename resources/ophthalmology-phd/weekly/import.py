# Imports one weekly issue from the monitoring workbook into the page data.
# python3 -I weekly/import.py <workbook.xlsx> <机会与变更.csv> <date>
# Writes weekly/<date>.zh.json (keeps its "text", replaces "rows") and weekly/<date>.log.zh.json.
# The narrative in "text" is written by hand from the issue report; this script only moves the tables.
import csv, json, re, sys, zipfile, xml.etree.ElementTree as ET
from pathlib import Path

xlsx, csv_path, date = sys.argv[1], sys.argv[2], sys.argv[3]
here = Path(__file__).resolve().parent
NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', 'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}

def sheets(path):
    z = zipfile.ZipFile(path)
    ss = [''.join(t.text or '' for t in si.iter('{%s}t' % NS['m'])) for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', NS)] if 'xl/sharedStrings.xml' in z.namelist() else []
    wb = ET.fromstring(z.read('xl/workbook.xml'))
    rmap = {r.get('Id'): r.get('Target') for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
    out = {}
    for sh in wb.find('m:sheets', NS):
        root = ET.fromstring(z.read('xl/' + rmap[sh.get('{%s}id' % NS['r'])].lstrip('/').replace('xl/', '')))
        rows = []
        for row in root.iter('{%s}row' % NS['m']):
            vals = []
            for c in row.findall('m:c', NS):
                t, v, isel = c.get('t'), c.find('m:v', NS), c.find('m:is', NS)
                vals.append(ss[int(v.text)] if t == 's' and v is not None else ''.join(x.text or '' for x in isel.iter('{%s}t' % NS['m'])) if t == 'inlineStr' and isel is not None else v.text if v is not None else '')
            rows.append(vals)
        out[sh.get('name')] = rows
    return out

def dicts(rows):
    h = rows[0]
    return [dict(zip(h, r + [''] * (len(h) - len(r)))) for r in rows[1:] if any(r)]

S = sheets(xlsx)
obs = dicts(S['本期机会与变更'])
log = dicts(S['来源和覆盖日志'])
arc = dicts(S['长期档案索引'])
raw = {r['观察ID']: r for r in csv.DictReader(open(csv_path, encoding='utf-8-sig'))}

PAGE_ROUTES = {'R2G01', 'R2G02', 'R2G03', 'R2G04', 'R2G05', 'R2G06', 'R2G07', 'R2G08', 'R2UAB', 'NZ2-01', 'NZ2-02', 'NZ2-03', 'NZ2-04', 'NZ2-05', 'NZ2-06', 'NZ2-07', 'CX01', 'CX02', 'CX03', 'CX04'}
COUNTRY = {'UK': 'United Kingdom', '英国': 'United Kingdom', '澳大利亚': 'Australia', '美国': 'United States', '德国': 'Germany', '荷兰': 'Netherlands', '加拿大': 'Canada',
           '新加坡': 'Singapore', '中国香港': 'Hong Kong', '瑞典': 'Sweden', '瑞士': 'Switzerland', '法国': 'France', '丹麦': 'Denmark', '芬兰': 'Finland', '日本': 'Japan',
           '韩国': 'South Korea', '新西兰': 'New Zealand', 'United States / partner university countries': 'United States'}
REGION = {'New Zealand': 'nz', 'Australia': 'au', 'United Kingdom': 'ukie', 'Ireland': 'ukie', 'United States': 'na', 'Canada': 'na',
          'Hong Kong': 'asia', 'Singapore': 'asia', 'Taiwan': 'asia', 'Japan': 'asia', 'South Korea': 'asia', 'Malaysia': 'asia', 'India': 'asia'}
for c in ['France', 'Finland', 'Germany', 'Spain', 'Denmark', 'Netherlands', 'Sweden', 'Switzerland']: REGION[c] = 'eu'
for c in ['South Africa', 'Israel', 'Brazil']: REGION[c] = 'other'

REL = [('upgraded_from_round2_unverified_lead', '第二轮未核线索升级'), ('new_project_under_known_route', '已知路线下的新课题'), ('new_route_current_round_closed', '新路线，当前轮次已截止'),
       ('new_discovery_closed', '新发现，本轮已截止'), ('new_discovery', '新发现'), ('new_to_baseline', '首次纳入'), ('new_route', '新路线'), ('new_lead', '新线索'), ('known_recheck', '已知记录复核')]
FIX = [('长尾agent提供CVNet线索，本agent追官方', '线索来自 CVNet，已追到官方页'), ('长尾agent亦提供CVNet线索', '也见于 CVNet'),
       ('原B是信息完整度；本周open_confirmed仅指公告仍开放', '第二轮的 B 类指信息完整度；本期「开放」只指公告仍开放'),
       ('补回首期漏监测的既有具体岗位', '补回首期漏查的已知岗位'), ('不可默认她符合', '不能默认你符合'), ('不能直接当作她海外博士录取或全奖', '不能直接当作你的海外博士录取或全奖'),
       ('研究员来源独立复核；原URL失败后用已取得来源ref重开', '复核前一步找到的来源；原网址打不开，用已取得的来源重新打开'), ('研究员来源独立复核', '复核前一步找到的来源'),
       ('公开社媒发现经研究员追原页，主控独立重开', '在公开社交平台发现，追到原页后再单独打开核对'),
       ('round2 ', '第二轮 '), ('NZ01–NZ11 and 第二轮 NZ2-01…07', 'NZ01–NZ11 和第二轮 NZ2-01–07')]
FUND_KEY = {'type': '类型', 'pool_id': '资金池', 'notes': '备注', 'duration': '期限', 'amount': '金额', 'international_fee_coverage': '国际学费', 'living_stipend': '生活津贴',
            'covered': '覆盖', 'international_fee_gap': '国际学费差额', 'stipend': '生活津贴', 'rtp_award': 'RTP 奖'}
FUND_VAL = {'competitive_studentship': '竞争性 studentship', 'employment': '雇佣合同', 'doctoral_admission_funding': '随博士录取评定的资助', 'competitive_partial_to_international': '竞争性，国际生部分覆盖',
            'unconfirmed_individual_support': '个人资助未确认', 'assistantship_and_fellowship': 'assistantship 和 fellowship', 'research_project_aid': '研究项目资助', 'tuition_only': '只含学费',
            'none': '无', 'competitive': '竞争性', 'unknown': '未知'}

def clean(s):
    s = (s or '').strip()
    for a, b in FIX: s = s.replace(a, b)
    s = re.sub(r'\s+[—–]\s+', lambda m: '：' if re.search(r'[\u3400-\u9fff]', s) else ': ', s)
    return s

def relation(s):
    s = clean(s)
    for code, label in REL:
        if s.startswith(code):
            rest = s[len(code):].lstrip(':： ')
            rest = rest.lstrip('；;')
            return label + ('：' + rest if rest else '')
    return s

def funding(s):
    s = clean(s)
    lines = [l for l in s.split('\n') if l.strip()]
    if not lines or not re.match(r'^[a-z_]+:', lines[0]): return [['', s]] if s else []
    out = []
    for l in lines:
        m = re.match(r'^([a-z_]+):\s*(.*)$', l)
        if not m: out[-1][1] += ' ' + l.strip(); continue
        v = m.group(2).strip()
        out.append([FUND_KEY.get(m.group(1), m.group(1)), FUND_VAL.get(v, v)])
    return out

def iso_of(r):
    t = r['截止原文']
    m = re.match(r'^(\d{4}-\d{2}-\d{2})', t)
    return m.group(1) if m else ''

# Annual or conflicting deadlines: the earliest date the report tells the reader to plan for.
GUESS = {'WAP-02': '2027-04-30', 'WAP-03': '2027-04-30', 'WAP-05': '2027-01-15', 'WAP-06': '2026-12-31', 'WEA05': '2027-01-15', 'WEA10': '2026-12-15', 'WEA11': '2027-02-01',
         'LT-03': '2027-01-15', 'LT-05': '2027-02-01', 'WEAX02': '2027-01-08', 'WEAX03': '2026-12-01', 'WR03': '2027-04-30', 'WR04': '2027-05-01'}

def status(r):
    s = raw[r['观察ID']]['原始状态']
    if r['观察ID'] == 'WG03': return 'fund'
    return {'open_confirmed': 'open', 'evergreen_route': 'route', 'lead': 'lead', 'closed_confirmed': 'closed', 'deadline_passed': 'closed'}[s]

def urls(s): return [u.strip() for u in re.split(r'[\n|]', s or '') if u.strip().startswith('http')]

rows = []
for r in obs:
    rid = r['观察ID']; c = raw[rid]
    country = COUNTRY.get(r['国家地区'], r['国家地区'])
    links = [x for x in [c['canonical实体ID']] + c['基线别名'].replace('|', ' ').split() if x in PAGE_ROUTES]
    if 'R2UAB' in r['本期与历史关系']: links.append('R2UAB')
    iso = iso_of(r) or GUESS.get(rid, '')
    rows.append({
        'id': rid, 'status': status(r), 'region': REGION[country], 'country': country, 'entity': c['canonical实体ID'], 'route': links[0] if links else '',
        'inst': clean(r['大学机构']), 'title': clean(r['项目或路线']), 'evidence': clean(r['招募证据状态']), 'degree': clean(r['博士类型']), 'topic': clean(r['方向']),
        'people': clean(r['导师']), 'deadlineText': clean(r['截止原文']), 'tz': clean(r['截止时区']), 'iso': iso, 'isoGuess': bool(iso and not iso_of(r)),
        'intake': clean(r['入学']), 'elig': clean(r['国际资格']), 'funding': funding(r['资金及缺口']), 'skills': clean(r['技能条件']), 'relation': relation(r['本期与历史关系']),
        'next': clean(r['下一步']), 'open': clean(r['仍待确认']), 'url': urls(r['官方/原始网址'])[:1][0] if urls(r['官方/原始网址']) else '',
        'more': urls(r['官方/原始网址'])[1:] + urls(r['辅助网址']), 'published': clean(r['原始发布日']), 'first': r['首次发现'][:10], 'checked': r['核验日期'][:10]
    })
    t = rows[-1]['open']
    if t.startswith('['):
        try: rows[-1]['open'] = '；'.join(json.loads(t))
        except Exception: pass

def access(s):
    k = s.lower()
    if k.startswith('no_') or 'no_relevant' in k: return 'none'
    if any(x in k for x in ['partial', 'blocked', 'fail', 'restricted', 'error', 'mixed', 'aggregator', 'not_verified']): return 'partial'
    if 'index' in k or 'search' in k: return 'index'
    return 'full'

LOG = [{'id': r['记录ID'], 'name': clean(r['来源/检索']), 'region': COUNTRY.get(r['地区'], r['地区']), 'access': access(r['访问状态']), 'query': clean(r['实际检索或方法记录']),
        'finding': clean(r['结论及限制']), 'urls': urls(r['网址']), 'date': r['核验日期'][:10]} for r in log]
ARC = [{'id': r['实体ID'], 'country': COUNTRY.get(r['国家地区'], r['国家地区']), 'inst': clean(r['大学机构']), 'name': clean(r['项目或路线']), 'type': r['记录类型'],
        'recheck': r['本期复核日'][:10] if r['本期复核日'][:2] == '20' else '', 'last': r['最后核验日'][:10], 'recruit': r['招聘状态'], 'entry': r['招生入口状态'],
        'fund': r['资金窗口状态'], 'evidence': r['证据状态'], 'obs': r['本期观察ID'], 'route': next((x for x in [r['实体ID']] + r['历史别名'].split() if x in PAGE_ROUTES), ''),
        'urls': urls(r['原始网址']), 'pool': r['共同资金池']} for r in arc]

main = here / f'{date}.zh.json'
data = json.loads(main.read_text()) if main.exists() else {}
data['rows'] = rows
main.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
(here / f'{date}.log.zh.json').write_text(json.dumps({'lang': 'zh', 'log': LOG, 'archive': ARC}, ensure_ascii=False, indent=1) + '\n')
from collections import Counter
print(len(rows), Counter(r['status'] for r in rows), Counter(r['region'] for r in rows))
print(len(LOG), Counter(r['access'] for r in LOG), len(ARC))
print('linked', [(r['id'], r['route']) for r in rows if r['route']])
