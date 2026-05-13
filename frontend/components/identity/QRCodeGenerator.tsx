'use client'

import React from 'react'
import QRCode from 'qrcode.react'

interface QRCodeGeneratorProps {
    citizenId: string
    name: string
    tazkiraNumber: string
}

export function QRCodeGenerator({ citizenId, name, tazkiraNumber }: QRCodeGeneratorProps) {
    const qrData = JSON.stringify({
        id: citizenId,
        name: name,
        tazkira: tazkiraNumber,
        timestamp: new Date().toISOString()
    })

    return (
        <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Digital Identity QR Code</h3>

            <div className="p-4 bg-white border-4 border-afghan-green rounded-lg">
                <QRCode
                    value={qrData}
                    size={256}
                    level="H"
                    includeMargin={true}
                />
            </div>

            <div className="mt-4 text-center">
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-gray-600">Tazkira: {tazkiraNumber}</p>
            </div>

            <button className="mt-4 px-6 py-2 bg-afghan-green text-white rounded-lg hover:bg-green-700">
                Download QR Code
            </button>
        </div>
    )
}
