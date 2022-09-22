import { NextApiRequest, NextApiResponse } from "next";
import { db } from "../../src/db";

export default function handler(req: NextApiRequest, resp: NextApiResponse) {
    if (req.method === "GET") { // Retrieve list of products
        return fetchProducts(req, resp);
    } else if (req.method === "POST") { // Add product
        return addProduct(req, resp);
    } else {
        resp.status(405).end();
    }
    return resp;
}

const fetchProducts = async (req: NextApiRequest, resp: NextApiResponse) => {
    const conn = await db();
    const products = await conn.all("SELECT * FROM products");
    return resp.status(200).json(products);
}

const addProduct = async (req: NextApiRequest, resp: NextApiResponse) => {
    const conn = await db();
    if (req.headers["content-type"] != "application/json") {
        console.error("Request doesn't have content-type: application/json, the API will not read your parameters without it :(");
        return resp.status(422).end();
    }
    if (!req.body.name || !req.body.description) {
        console.error("Request doesn't is missing required parameters (name, description)");
        return resp.status(422).json({ error: "Request doesn't is missing required parameters (name, description). Request sent: " + JSON.stringify(req.body) });
    }
    await conn.run("INSERT INTO products(name, description) VALUES (?,?)", req.body.name, req.body.description);
    return resp.status(201).end();
}