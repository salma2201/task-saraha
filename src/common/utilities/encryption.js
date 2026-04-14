import crypto from "node:crypto"
export function encryption(plaintext){
    // 8 byte --- 32*8=256 bit >> secrete key must be 32 
    const iv =crypto.randomBytes(16); //16*32
    const cipher = crypto.createCipheriv("aes-256-cbc",
    Buffer.from("11152648559522222478298563214785")
    ,iv
);
 let encryptedData = cipher.update(
        plaintext,
        "utf-8",
        "hex"
    );
encryptedData+=cipher.final("hex");
 return encryptedData;
}
export function decryption(){}