import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import * as logic from '../logic.js';
const source=readFileSync(new URL('../app.js',import.meta.url),'utf8').replace(/^import .*;\n/gm,'').replace(/\ninit\(\);\s*$/,'');
function context(){const c=vm.createContext({...logic,document:{addEventListener(){}},window:{addEventListener(){}},location:{hash:'#reyting'}});vm.runInContext(source,c);vm.runInContext(`Object.assign(state,{authReady:true,roleReady:true,profileReady:true,rosterReady:true,ballotsReady:true,expertsReady:true,controlsReady:true,ownBallotReady:true,students:{a:'Ali',b:'Vali'},ballots:{e:{scores:{a:42}}},ownBallot:{scores:{a:42}},user:{uid:'e'},profile:{name:'Expert',approved:true}})`,c);return c;}
test('hidden ranking does not expose scores to ordinary visitors; admin can view',()=>{const c=context();let html=vm.runInContext('renderRanking()',c);assert.match(html,/hali e’lon qilinmagan/);assert.doesNotMatch(html,/4\.200|Ali|CSV yuklash/);html=vm.runInContext('state.admin=true;renderRanking()',c);assert.match(html,/4\.200/);assert.match(html,/faqat admin/);html=vm.runInContext('state.admin=false;state.controls.resultsVisible=true;renderRanking()',c);assert.match(html,/4\.200/);});
test('locked scores disable only previously saved fields and retain zero',()=>{const c=context();const html=vm.runInContext('state.ownBallot={scores:{a:0}};state.controls.editingEnabled=false;renderExpert()',c);assert.match(html,/data-student="a"[^>]*disabled/);assert.doesNotMatch(html,/data-student="b"[^>]*disabled/);assert.match(html,/value="0" selected/);assert.match(html,/qulflangan/);});
test('admin panel contains both independent controls',()=>{const c=context();const html=vm.runInContext('state.admin=true;renderAdmin()',c);assert.match(html,/data-control="resultsVisible" data-value="true"/);assert.match(html,/data-control="editingEnabled" data-value="false"/);});
