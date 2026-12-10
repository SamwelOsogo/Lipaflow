import  request  from "supertest";
import { describe, expect ,it  } from 'vitest';
import { createApp } from "./app.js";
const app = createApp();
describe('GET /health',() => {
    it('reports ok',async() => {
        const response = await request(app).get('/health');
        expect (response.status).toBe(200);
         expect (response.body).toEqual({ status: 'ok' }) ;  
         });
         it('does not reveal that the server runs Express', async () =>{
            const response =await request(app).get('/health');
            expect(response.headers[`x-powered-by`]).toBeUndefined();
         });
        });
describe('unknown routes', () => {
    it('return a JSON 404', async () =>{
        const response= await request(app).get('/nope');
        expect (response.status).toBe(404);
         expect (response.body).toEqual({error: 'Not found' }) ;
        
    });
});
describe('malformed JSON',() =>{
    it('returns 400 instead of a server error', async () => {
                const response= await request(app)
                .post('/anything')
                .set('Content-type' , 'application/json')
                .send('{"broken"');
                expect (response.status).toBe(400);
         expect (response.body).toEqual({error: 'Invalid JSON' }) ;
    });
});
