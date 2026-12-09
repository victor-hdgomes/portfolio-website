// Regenerates public/models/character.enc from character.glb.
//
// Run from this directory:  node encrypt.cjs
//
// The .glb is the source and is deliberately NOT under public/: anything in
// public/ is served, and shipping the plain model alongside the encrypted one
// makes the encryption pointless. Note that the key below also has to exist in
// the browser bundle for the page to decrypt the file, so this is obfuscation,
// not protection. See src/components/Character/utils/character.ts.
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const SOURCE = path.join(__dirname, "character.glb");
const TARGET = path.join(__dirname, "..", "..", "public", "models", "character.enc");

const encryptFile = (inputFile, outputFile, password) => {
  const key = crypto.createHash("sha256").update(password).digest();
  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  const input = fs.createReadStream(inputFile);
  const output = fs.createWriteStream(outputFile);

  output.write(iv);
  input.pipe(cipher).pipe(output);
  output.on("finish", () => console.log("wrote " + outputFile));
};

encryptFile(SOURCE, TARGET, "Character3D#@");
