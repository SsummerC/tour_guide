import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export function database(file=':memory:'){
 const sqlite=new DatabaseSync(file);sqlite.exec('PRAGMA foreign_keys=ON');
 if(!sqlite.prepare("SELECT name FROM sqlite_master WHERE name='users'").get())sqlite.exec(readFileSync(new URL('../drizzle/0000_accounts.sql',import.meta.url),'utf8').replaceAll('--> statement-breakpoint',''));
 return {
  sqlite,
  prepare(sql){
   const statement=sqlite.prepare(sql);
   return {bind(...args){return {
    async first(){return statement.get(...args)||null;},
    async all(){return {results:statement.all(...args)};},
    async run(){return statement.run(...args);}
   };}};
  },
  async batch(statements){
   sqlite.exec('BEGIN');try{const result=[];for(const s of statements)result.push(await s.run());sqlite.exec('COMMIT');return result;}catch(e){sqlite.exec('ROLLBACK');throw e;}
  }
 };
}
