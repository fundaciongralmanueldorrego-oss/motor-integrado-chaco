import {health} from '../lib/sources.mjs';
export async function onRequestGet(){return Response.json(await health());}
