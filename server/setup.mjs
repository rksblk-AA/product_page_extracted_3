// Interactive, masked password entry. Never accept secrets on the command line.
import {stdin, stdout} from 'node:process';
import {randomBytes} from 'node:crypto';
import {emitKeypressEvents} from 'node:readline';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {derive} from './dispatch.mjs';

if (!stdin.isTTY) throw Error('Use a private terminal in the project folder.');
emitKeypressEvents(stdin);
function secret(prompt){
  stdout.write(prompt);
  return new Promise(resolve=>{
    let value='';
    stdin.setRawMode(true);
    stdin.resume();
    function onKey(ch,key){
      if(key.ctrl && key.name==='c'){stdin.setRawMode(false);process.exit(1)}
      if(key.name==='return'||key.name==='enter'){
        stdin.off('keypress',onKey);stdin.setRawMode(false);stdin.pause();stdout.write('\n');
        resolve(value);return;
      }
      if(key.name==='backspace') value=value.slice(0,-1);
      else if(ch && !key.ctrl && !key.meta && !/[\x00-\x1f]/.test(ch)) value+=ch;
    }
    stdin.on('keypress',onKey);
  });
}
const password=await secret('New owner passphrase (hidden, 16–256 characters): ');
if(password.trim().length<16||password.length>256 || password!==await secret('Confirm passphrase: ')){
  console.error('Length or confirmation failed. No changes saved.');process.exit(1);
}
const salt=randomBytes(16).toString('hex');
const hash=salt+':'+(await derive(password,salt)).toString('hex');
const file='.env.local';
const old=existsSync(file)?readFileSync(file,'utf8'):'';
const content=old.replace(/^AIRO_ADMIN_HASH=.*(?:\r?\n|$)/gm,'');
writeFileSync(file,content.trimEnd()+'\nAIRO_ADMIN_HASH='+hash+'\n',{mode:0o600});
console.log('Owner password hash updated locally. Restart the preview if it does not reload automatically.');
