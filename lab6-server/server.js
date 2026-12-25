const express = require("express");
const path = require("path");
const { mkdir, appendFile } = require("node:fs/promises");
const { randomUUID } = require("node:crypto");

const app = express();
const PORT = 3000;
const HOST = "0.0.0.0";

const publicDir = path.join(__dirname, "public");
const dataDir = path.join(__dirname, "data");
const feedbackFile = path.join(dataDir, "feedback.jsonl");

app.use(express.static(publicDir));
app.use(express.json({ limit: "10kb"}));

app.post("/api/contact", async (req, res) => {
    try {
        const body = req.body;

        if (body == null || typeof body !== "object" || Array.isArray(body)) {
            return res.status(400).json({ ok: false, error:"Request body must be a JSON object."});
        }

        const { name, email, subject, message, phone } = body;

        const isValidText = (value) => typeof value == "string" && value.trim() !== "";

        if(!isValidText(name) || !isValidText(email) || !isValidText(subject) || !isValidText(message)) {
            return res.status(400).json({
                ok: false,
                error: "Fields name, email, subject and message are required.",
            });
        }

        if (phone !== undefined && typeof phone !== "string") {
            return res.status(400).json({ ok: false, error:"Phone must be a string."});
        }

        const trimmedPhone = typeof phone == "string" ? phone.trim() : "";

        if (trimmedPhone !== "" && !/^[+0-9()\-\s]+$/.test(trimmedPhone)) {
            return res.status(400).json({
                ok: false,
                error: "Phone may contain only +, digits, spaces, ( and -."
            });
        }

        if (
            name.trim().length > 100 ||
            email.trim().length > 254 ||
            subject.trim().length > 200 ||
            message.trim().length > 5000 ||
            trimmedPhone.length > 30
        ) {
            return res.status(400).json({ ok: false, error:"One or more fields are too long."});
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({ ok: false, error:"A valid email address is required."});
        }

        const record = {
            id: randomUUID(),
            createdAt: new Date().toISOString(),
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            phone: trimmedPhone,
        };

        await mkdir(dataDir, { recursive:true });
        await appendFile(feedbackFile, JSON.stringify (record) + "\n", "utf8");

        return res.status(201).json({
            ok: true,
            message: "Feedback saved locally.",
            id: record.id,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, error:"Internal server error."});
    }
});

app.use((error, req, res, next) => {
    if (error.type == "entity.parse.failed") {
        return res.status(400).json({ ok: false, error: "Request body must be valid JSON."});
    }
    if (error.type == "entity.too.large") {
        return res.status(413).json({ ok: false, error: "Request body is too large."});
    }
    console.error(error);
    return res.status(500).json({ ok: false, error:"Internal server error."});
});

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});