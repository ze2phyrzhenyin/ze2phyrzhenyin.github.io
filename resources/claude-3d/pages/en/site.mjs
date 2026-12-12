// English text. Same entries as ../zh/site.mjs. Straight apostrophes are fine: build.mjs sets the typographic ones.
export default {
  htmlLang: 'en',
  title: 'Making 3D video with Claude and Codex',
  description: 'Short 3D films with Claude Code, Codex and Blender: shot list, greybox, light and materials, review, render costs, video models, sound and publishing labels, with a sample project you can run.',
  titleJoin: ' | ',
  descriptionJoin: '. ',
  chrome: {
    skip: 'Skip to content', hub: 'All guides', brand: '3D video guide', nav: 'Guide sections', languages: 'Language',
    theme: 'Switch colour theme', themeLabel: 'Theme', references: 'Sources', next: 'Next page', index: 'On this page'
  },
  common: {
    copy: 'Copy', copied: 'Copied', copyFailed: 'Selected, use system copy', codeLabel: 'Code', compareLabel: 'Switch picture', kilobytes: 'KB',
    gate: ['Hand over', 'Passes when', 'Common mistake']
  },
  calculators: {
    pricePlaceholder: 'Unit price',
    render: {
      fields: {seconds: 'Duration (seconds)', fps: 'Frame rate (fps)', per: 'Time per frame (seconds)'},
      note: 'The frame count is rounded up, then multiplied by the time per frame. The result assumes one machine rendering without a break.', source: 'Blender animation output'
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
    common: {
      theme: {light: 'Light', dark: 'Dark', toLight: 'Switch to light mode', toDark: 'Switch to dark mode'},
      copied: 'Copied', copyFailed: 'Selected, use system copy'
    },
    home: {}, workflow: {}, agents: {}, picture: {}, hybrid: {}, delivery: {}, cases: {},
    tools: {
      found: {one: '{n} tool shown', other: '{n} tools shown'},
      picked: ' ({n})',
      chosen: {other: '{n} of three selected.'},
      shortcut: 'Compare selected tools ({n})',
      tableLabel: 'Use, limits and setup of the selected tools',
      tool: 'Tool',
      remove: 'Remove',
      removeAria: 'Remove {name}',
      rows: ['Use', 'Limits', 'Setup']
    },
    estimate: {
      frames: {one: '{n} frame', other: '{n} frames'},
      minutes: {one: 'about {n} minute', other: 'about {n} minutes'},
      renderJoin: ', ',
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
