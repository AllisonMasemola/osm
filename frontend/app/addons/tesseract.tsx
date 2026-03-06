/**
 * Create a reusable tessact component for easy scalability
 * */
"use client";

import { useEffect, useState } from "react";


interface OCRProps {
    file_upload: File | null;
    onExtract: (text: string) => void;
}

export default function OCR({ file_upload, onExtract }: OCRProps) {
    const [loading, setLoading] = useState(false);

    // Run OCR when the file changes
    useEffect(() => {
        if (!file_upload) return;

        const runOCR = async () => {
            setLoading(true);

            const Tesseract = (await import("tesseract.js")).default;

            const result = await Tesseract.recognize(file_upload, "eng", {
                logger: (m: any) => console.log(m), // todo: remove this so data is not leaked to the console
            });

            onExtract(result.data.text);
            setLoading(false);
        };

        runOCR();
    }, [file_upload]);

    return (
        <>
            {loading && (
                <p className="text-sm text-gray-500 mt-2">
                    Extracting text...
                </p>
            )}
        </>
    );
}
