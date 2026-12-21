async () => {
 const checks=[]; const ok=(name,value)=>{if(!value)throw new Error(name);checks.push(name)};
 const $=s=>document.querySelector(s), visible=()=>[...document.querySelectorAll('.event')].filter(e=>!e.hidden).map(e=>e.id);
 const set=(id,value)=>{$('#'+id).value=value;$('#'+id).dispatchEvent(new Event('input',{bubbles:true}));};
 const data=await (await fetch('../events.json')).json();
 const total=data.events.length;
 const dueCount=days=>data.notices.filter(n=>Date.parse(n.date)-Date.parse(data.reportDate)<=days*86400000).length;
 $('#filters').reset();ok('all events',visible().length===total);
 for (const grade of ['A','B']) {set('priority',grade);ok('medFEL in '+grade,visible().includes('medfel')===(grade==='A'));}
 $('#filters').reset();set('country','DE');set('sector','logistics');ok('combined filters',visible().length===data.events.filter(e=>e.country==='德国'&&e.sectors.includes('仓储与物流')).length);
 set('search','fruit');ok('keyword combination',visible().length===2);
 $('#filters').reset();set('search','castellon');ok('accent-insensitive search',visible().includes('time-of-spain'));
 set('search','zzzz-not-found');ok('empty state',!$('#empty').hidden && $('#event-list').hidden);
 $('#empty-reset').click();ok('reset',visible().length===total);
 $('[data-view="new"]').click();ok('new additions',visible().length===data.events.filter(e=>e.update==='本期新增').length);
 $('#filters').reset();$('#fruit-logistica .save-event').click();$('[data-view="saved"]').click();
 ok('saved filter',visible().length===1 && visible()[0]==='fruit-logistica');
 ok('saved persistence',JSON.parse(localStorage.getItem('rex-opportunities-saved')).includes('fruit-logistica'));
 $('#fruit-logistica .save-event').click();ok('remove saved',visible().length===0 && !$('#empty').hidden);
 location.hash='ambassadeurs-ia';await new Promise(r=>setTimeout(r,350));ok('filtered deep link',!$('#ambassadeurs-ia').hidden && $('#ambassadeurs-ia').open && visible().length===total);
 $('#sort').value='deadline';$('#sort').dispatchEvent(new Event('change',{bubbles:true}));ok('deadline ordering',$('#event-list .event').id==='fosdem');
 $('#ambassadeurs-ia summary').click();await new Promise(r=>setTimeout(r,240));ok('collapse',!$('#ambassadeurs-ia').open);
 $('#ambassadeurs-ia summary').click();await new Promise(r=>setTimeout(r,240));ok('expand',$('#ambassadeurs-ia').open);
 $('#expand').click();ok('expand visible',[...document.querySelectorAll('.event')].every(e=>e.open));
 $('#expand').click();ok('collapse visible',[...document.querySelectorAll('.event')].every(e=>!e.open));
 $('[data-window="7"]').click();ok('7-day reminders',document.querySelectorAll('.deadline-list li:not([hidden])').length===dueCount(7));
 $('[data-window="30"]').click();ok('30-day reminders',document.querySelectorAll('.deadline-list li:not([hidden])').length===dueCount(30));
 const txt=await (await fetch('../prompt.txt')).text();ok('prompt download equality',$('#prompt-text').textContent===txt);
 ok('Europe scope',!txt.includes('约 300 公里')&&txt.includes('德国'));
 const descriptor=Object.getOwnPropertyDescriptor(navigator,'clipboard');
 try {
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('denied')}},configurable:true});
  $('#copy-prompt').click();await new Promise(r=>setTimeout(r,20));
  ok('copy fallback',getSelection().toString().trimEnd()===txt.trimEnd());
 } finally {
  if(descriptor)Object.defineProperty(navigator,'clipboard',descriptor);else delete navigator.clipboard;
 }
 getSelection().removeAllRanges();$('#prompt-text').closest('details').open=false;
 set('country','NL');window.dispatchEvent(new Event('beforeprint'));ok('print all',visible().length===total);
 window.dispatchEvent(new Event('afterprint'));ok('restore after print',visible().length===data.events.filter(e=>e.country==='荷兰').length&&visible().includes('webwinkel'));
 $('#filters').reset();history.replaceState(null,'',location.pathname);scrollTo({top:0,behavior:'instant'});
 ok('no mobile overflow',document.documentElement.scrollWidth<=innerWidth);
 return {passed:checks.length,checks,width:innerWidth};
}
