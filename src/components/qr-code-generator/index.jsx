import { useState } from "react";
import { QRCode } from "react-qr-code";

export default function QrCodeGenerator() {
    const [qrCode, setQrCode] = useState(null);
    const [inputValue, setInputValue] = useState('');

    function generateQrCode() {
        setQrCode(inputValue);
    }

    return (
        <>
            <h1>QR Code Generator</h1 >
            <div>
                <input type="text" value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter text to generate QR code" />
                <button disabled={!inputValue || inputValue.trim() === ''} onClick={() => generateQrCode()}>Generate QR Code</button>
            </div>

            <div>
                <QRCode id="qr-code-value" value={qrCode} size={400} bgColor="#fff"></QRCode>
            </div>
        </>
    )
}