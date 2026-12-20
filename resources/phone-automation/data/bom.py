"""Reads the purchasing workbook into bom.zh.json.  python3 -I bom.py <REX_CoreXY_中法采购清单.xlsx> <out.json>   (needs openpyxl)"""
import json, sys, openpyxl
v = openpyxl.load_workbook(sys.argv[1], data_only=True); f = openpyxl.load_workbook(sys.argv[1])
def link(ws, c): h = f[ws][c].hyperlink; return h.target if h else None
cn, fr, rx = v['零件与国内采购'], v['法国采购'], v['REX 试配附件']; rows = []
for r in range(8, 70):
    a = [c.value for c in cn[r][1:]]; b = [c.value for c in fr[r][1:]]; assert a[0] == b[0] and a[0].startswith('M'), r
    rows.append(dict(id=a[0], qty=a[4], cn=None if str(a[8]).startswith('含在') else a[7], cnIn=a[8][2:] if str(a[8]).startswith('含在') else None, cnEst=a[8] == '估算',
        cnUrl=[u for u in (link('零件与国内采购', f'K{r}'), link('零件与国内采购', f'L{r}')) if u], need=b[3], pack=b[4], packs=b[5], fr=round(b[7], 2), frBasis={'实价': 'list', '询价': 'quote', '估算': 'est'}[b[8]], frUrl=link('法国采购', f'K{r}'),
        zh=dict(group=a[1], name=a[2], spec=a[3], unit=a[5], cat=a[6], frItem=b[2], note=b[10])))
kit = []
for r in range(8, 13):
    a = [c.value for c in rx[r][1:]]
    kit.append(dict(id=a[0], qty=a[3], cn=a[6], fr=a[9], cnUrl=[link('REX 试配附件', f'J{r}')], frUrl=link('REX 试配附件', f'M{r}'), cnBasis=a[7], frBasis=a[10], zh=dict(name=a[1], spec=a[2], unit=a[4], cat=a[5], note=a[12])))
json.dump(dict(rows=rows, kit=kit), open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False, indent=1)
first = [r for r in rows if r['id'] <= 'M57']
print(len(rows), sum(r['cn'] or 0 for r in first), round(sum(r['fr'] for r in first), 2), round(sum(r['fr'] for r in rows), 2), sum(r['frBasis'] == 'quote' for r in rows))
