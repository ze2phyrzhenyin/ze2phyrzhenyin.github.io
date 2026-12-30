"""Materials and render settings shared by the stage and the small models"""
import bpy, os
from kit import mat
def materials():
    for a in (('wall', '#565d61', .8), ('body', '#8b9296', .5), ('front', '#c9cdcd', .42), ('white', '#eceeec', .35), ('grey', '#7a8287', .5), ('dark', '#30373b', .5), ('black', '#0c0f11', .3), ('slab', '#6b7479', .35), ('stone', '#dfe1df', .3), ('inside', '#5b6266', .7), ('wood', '#8f8a80', .6), ('water', '#5f7079', .15), ('cell', '#53626d', .3), ('leaf', '#98a29f', .75), ('earth', '#3c4346', .8)): mat(*a)
    mat('steel', '#c3c7c9', .25, 1); mat('gold', '#b9b4a4', .35, .8); mat('glass', '#101417', .08, coat=1); mat('smoke', '#aeb8bb', .1, trans=.8); mat('yellow', '#e9bb00', .42); mat('glow', '#ffcc00', .4, emit=.62)
def engine(sc, spp):
    sc.render.engine = 'CYCLES'; c = sc.cycles; c.samples = spp; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 8; c.sample_clamp_indirect = 4
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d, 'use', True) for d in pr.devices]; c.device = 'GPU'
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes['Background']; bg.inputs[0].default_value = (.0027, .0037, .0048, 1); bg.inputs[1].default_value = 1
    sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = -.42; sc.render.image_settings.file_format = 'PNG'
