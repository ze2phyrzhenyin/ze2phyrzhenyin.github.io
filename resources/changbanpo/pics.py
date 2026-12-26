"""Pictures of the page, from the project folder to webp. python3 pics.py <zhangban-vr folder>"""
import sys, os; from PIL import Image
Image.MAX_IMAGE_PIXELS = None; P = os.path.expanduser(sys.argv[1]); O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/guides/changbanpo'); os.makedirs(O + '/pic', exist_ok=True)
old = {'woodcut1591': '明刻本-赵云1591.jpg', 'kuniyoshi': '日本版画-长坂桥1852.jpg', 'yoshitoshi': '日本版画-张飞在桥上1883.jpg', 'newyear': '年画-当阳长板坡.jpg', 'album-zhaoyun': '清末画册-赵云.jpg', 'album-robe': '清末画册-红帔.jpg', 'now-robe': '今演-糜夫人黄帔和椅子.jpg', 'now-arrow': '今演-糜夫人中箭.jpg', 'now-zhangfei': '今演-张飞.jpg', 'now-flip': '今演-赵云翻桌.jpg', 'court': '今演-桌围椅披.jpg', 'laoshaohuan': '年画-老少换桌椅.jpg', 'wall1918': '检场举城墙布1922.jpg', 'tree1918': '检场扶假树1922.jpg', 'theatre1925': '北京戏园照片1925.jpg', 'stage1918': '老戏台台面1922.jpg', 'balcony1918': '北京戏园楼座1918.jpg', 'box1918': '包厢女客1922.jpg', 'troupe1874': '戏班合影1874.png', 'band1918': '台上乐队1922.jpg', 'daluo': '大锣.jpg', 'xiaoluo': '小锣.jpg', 'naobo': '铙钹.jpg', 'bangu': '板鼓.jpg'}
new = {'well': '井-手', 'well-chair': '井', 'empty': '井-空', 'bridge': '桥', 'bridge-far': '桥-远', 'bridge-hands': '桥-手', 'undo': '拆', 'marks': '印子', 'curtain': '幕半', 'closed': '幕合', 'behind': '背后', 'seats': '池座', 'box': '右边', 'house': '全台', 'robe': '帔', 'start': '开场', 'grey': '灰-桥'}
size = {}
def out(src, name, w, q):
    if not os.path.exists(src): return print('missing', src)
    m = Image.open(src).convert('RGB'); m.thumbnail((w, w)); m.save(f'{O}/pic/{name}.webp', quality=q, method=5); size[name] = m.size
for n, f in old.items(): out(f'{P}/参考/可公开/{f}', n, 700 if n in ('daluo', 'xiaoluo', 'naobo', 'bangu') else 1500, 80)
for n, f in new.items(): out(f'{P}/片/照/{f}.png', n, 1920, 84)
T = f'{P}/样/出/暂/'; m = Image.open(T + '漆色.png').convert('RGB').resize((1024, 1024)); m.save(O + '/assets/lacquer.webp', quality=80); Image.open(T + '漆糙.png').convert('RGB').resize((512, 512)).save(O + '/assets/lacquer-rough.webp', quality=70)
c = Image.open(T + '毯.png').convert('RGB'); s = c.height; x = (c.width - s) // 2; c.crop((x, 0, x + s, s)).resize((1024, 1024), Image.LANCZOS).save(O + '/assets/carpet.webp', quality=78)
import json; json.dump(size, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sizes.json'), 'w'), indent=0); print(len(size), 'pictures')
