import  request  from "supertest";
import { afterEach, describe, expect , it , vi } from 'vitest';
import { createApp } from "./app.js";

function makeApp(checkDatabase: () => Promise<void> = async () => {}) {
    return createApp({ checkDatabase });
}
afterEach(() => {
    vi.restoreAllMocks();
});

describe('GET /health',() => {
    it('reports ok',async() => {
        const response = await request(makeApp()).get('/health');
        expect (response.status).toBe(200);
         expect (response.body).toEqual({ status: 'ok' }) ;  
         });
         it('does not reveal that the server runs Express', async () =>{
            const response =await request(makeApp()).get('/health');
            expect(response.headers[`x-powered-by`]).toBeUndefined();
         });
        });
describe('unknown routes', () => {
    it('return a JSON 404', async () =>{
        const response= await request(makeApp()).get('/nope');
        expect (response.status).toBe(404);
         expect (response.body).toEqual({error: 'Not found' }) ;
        
    });
});
describe('malformed JSON',() =>{
    it('returns 400 instead of a server error', async () => {
                const response= await request(makeApp())
                .post('/anything')
                .set('Content-type' , 'application/json')
                .send('{"broken"');
                expect (response.status).toBe(400);
         expect (response.body).toEqual({error: 'Invalid JSON' }) ;
    });
        describe("GET /ready", () => {
         
  it("returns 200 when checkDatabase succeeds", async () => {
    const app = createApp({
      checkDatabase: vi.fn().mockResolvedValue(undefined),
    });

    const response = await request(app).get("/ready");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ready" });
  });

  it("returns 503 when checkDatabase fails", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const app = createApp({
      checkDatabase: vi.fn().mockRejectedValue(new Error("DB offline")),
    });

    const response = await request(app).get("/ready");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({ status: "unavailable" });
    expect(errorSpy).toHaveBeenCalled();
  });
    });
    describe('unexpected errors',() =>{
      it("returns 500 internal server error when a route passes an unexpected error", async() =>{
        const errorSpy = vi.spyOn(console,'error').mockImplementation(() => {});
        const response = await request(makeApp()).get('/boom');
         expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "Internal server error" });
    expect(errorSpy).toHaveBeenCalled();

      })
    })
});