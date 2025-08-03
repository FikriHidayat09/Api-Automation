const assert = require("assert");
const { expect } = require('chai');

describe("Get list user", function () {
    it("Get user with id 2 should be success", async function () {
        const response = await fetch("https://reqres.in/api/users/2");
        const responseApi = await response.json();

        // bawaan node.js
        // assert.strictEqual(response.status, 200);
        // assert.strictEqual(responseApi.data.first_name, "Janet");

        // chai
        expect(response.status).to.equal(200);
        expect(responseApi.data.first_name).to.include("Janet");
    })
    it("create new user, should be success", async function () {
        const response = await fetch("https://reqres.in/api/users", {
            method: "POST",
            headers: {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: "fikri",
                job: "staff",
            }),
        });
        const data = await response.json();
        //console.log(data);
        expect(response.status).to.equal(201);
        expect(data.name).to.include("fikri");
    })
    it("update new user, should be success", async function () {
       const response = await fetch("https://reqres.in/api/users/2", {
            method: "PATCH",
            headers: {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: "Fikri",
                job: "QA Engineer",
            }),
        });
        const data = await response.json();
        
        //console.log(data);
        expect(response.status).to.equal(200);
        expect(data.name).to.include("Fikri");
        expect(data.job).to.include("QA Engineer");
    })
    it("delete user, should return status 204", async function () {
    const response = await fetch("https://reqres.in/api/users/2", {
      method: "DELETE",
      headers: {
        "x-api-key": "reqres-free-v1"
      }
    });

    expect(response.status).to.equal(204);
  });
});