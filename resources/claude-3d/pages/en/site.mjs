// English text. Same entries as ../zh/site.mjs. Straight apostrophes are fine: build.mjs sets the typographic ones.
export default {
  htmlLang: 'en',
  title: '3D and AI video guide',
  description: 'Short films with Claude Code, Codex, Blender and video models: when to use 3D, when to generate with AI and how to combine them, one workflow for both, the tools for each style, prompts, costs, sound and publishing labels, with a sample project you can run.',
  titleJoin: ' | ',
  descriptionJoin: '. ',
  chrome: {
    skip: 'Skip to content', hub: 'All guides', brand: '3D and AI video guide', nav: 'Guide sections', menu: 'Menu', closeMenu: 'Close menu', languages: 'Language',
    references: 'Sources', next: 'Next page', index: 'On this page'
  },
  common: {
    copy: 'Copy', codeLabel: 'Code', kilobytes: 'KB', wipe: 'Drag the divider to compare the two pictures', compareLabel: 'Picture on the left',
    gate: ['Hand over', 'Passes when', 'Common mistake'], split: ['3D animation', 'AI generation'],
    routes: {'3d': '3D', ai: 'AI', code: 'Code', mix: 'Mixed'}
  },
  calculators: {
    pricePlaceholder: 'Unit price',
    render: {
      fields: {seconds: 'Duration (seconds)', fps: 'Frame rate (fps)', per: 'Time per frame (seconds)'},
      note: 'The frame count is rounded up, then multiplied by the time per frame. The result assumes one machine rendering without a break.', source: 'Blender animation output'
    },
    generate: {
      fields: {length: 'Length of the film (seconds)', rate: 'Price per second ($)', takes: 'Average takes per shot'},
      note: 'Seconds × price × takes. Reference video such as a greybox is billed separately, and the cost of image models is not included.', source: 'Runway price list'
    },
    quota: {
      intro: 'Record the difference in usage before and after one trial, within the same limit window.',
      fields: {percent: 'Trial usage (%)', tested: 'Shots in the trial', shots: 'Shots planned'},
      note: 'Trial usage × shots planned ÷ shots in the trial. Valid only for tasks with a similar model, context and complexity.', source: 'Claude usage limits'
    },
    api: {
      intro: 'Take the unit prices from the price list of the model you use. Amounts are in US dollars.',
      fields: {input: 'Input tokens', output: 'Output tokens', inprice: 'Input price ($ per million tokens)', outprice: 'Output price ($ per million tokens)'},
      note: 'Input and output tokens are each multiplied by their unit price, then divided by one million. Caching, batch discounts and credits for external video services are counted separately.', source: 'Anthropic price list'
    }
  },
  // Strings guide.js needs after the page has loaded.
  runtime: {
    common: {theme: {toLight: 'Switch to light mode', toDark: 'Switch to dark mode'}, copied: 'Copied', copyFailed: 'Selected, use system copy'},
    tools: {found: {one: '{n} tool', other: '{n} tools'}},
    cases: {found: {one: '{n} project', other: '{n} projects'}},
    styles: {found: {one: '{n} style', other: '{n} styles'}},
    estimate: {
      frames: {one: '{n} frame', other: '{n} frames'},
      minutes: {one: 'about {n} minute', other: 'about {n} minutes'},
      renderJoin: ', ',
      generated: '{n} seconds generated, about ${cost}',
      quota: 'About {n}% of that limit window',
      cost: '${n}',
      invalid: '{label}: enter a valid number.',
      range: 'These values are out of range.'
    },
    handbook: {
      briefJoin: ': ',
      copied: 'Prompt copied.',
      selectedAll: "The full text is selected. Use your system's copy command.",
      fileName: 'claude-3d-project-prompt.txt'
    }
  }
};
