import {dispatch} from '../server/dispatch.mjs';
export default function handler(req,res){return dispatch('admin',req,res)}
