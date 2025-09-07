"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UploadCloud } from "lucide-react";
import { useState, useRef } from "react";

type ScannedData = {
    merchant: string;
    date: string;
    total: number;
    tax: number;
    items: { description: string, amount: number }[];
}

export default function ReceiptsPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<ScannedData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      handleScan();
    }
  };

  const handleScan = () => {
    setIsScanning(true);
    setScannedData(null);
    setTimeout(() => {
        setScannedData({
            merchant: "SuperMart",
            date: "2024-07-21",
            total: 55.75,
            tax: 2.79,
            items: [
                { description: "Milk", amount: 3.50 },
                { description: "Bread", amount: 2.25 },
                { description: "Chicken Breast", amount: 12.50 },
                { description: "Apples", amount: 4.50 },
                { description: "Cereal", amount: 5.21 },
            ]
        });
        setIsScanning(false);
    }, 2000);
  };
  
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Scan Receipt</h1>
        <Card className="text-center">
            <CardHeader>
                <CardTitle>Upload a receipt to scan</CardTitle>
                <CardDescription>We'll automatically extract the details for you.</CardDescription>
            </CardHeader>
            <CardContent>
                <div 
                    className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center space-y-4 cursor-pointer hover:bg-accent/50 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <UploadCloud className="h-12 w-12 text-muted-foreground" />
                    <p className="text-muted-foreground">Click or drag file to this area to upload</p>
                    <Input 
                        ref={fileInputRef}
                        type="file" 
                        className="hidden" 
                        onChange={handleFileChange} 
                        accept="image/*,.pdf"
                    />
                </div>
                <Button className="mt-6" onClick={handleScan} disabled={isScanning}>
                    {isScanning ? "Scanning..." : "Scan Receipt"}
                </Button>
            </CardContent>
        </Card>

        {isScanning && (
            <div className="flex items-center justify-center p-8">
                <p className="text-muted-foreground animate-pulse">Scanning your receipt...</p>
            </div>
        )}

        {scannedData && (
            <Card>
                <CardHeader>
                    <CardTitle>Scanned Details</CardTitle>
                    <CardDescription>Review the extracted information and add it to your ledger.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div><span className="font-semibold">Merchant:</span> {scannedData.merchant}</div>
                        <div><span className="font-semibold">Date:</span> {scannedData.date}</div>
                        <div><span className="font-semibold">Total:</span> ${scannedData.total.toFixed(2)}</div>
                        <div><span className="font-semibold">Tax:</span> ${scannedData.tax.toFixed(2)}</div>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {scannedData.items.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.description}</TableCell>
                                    <TableCell className="text-right">${item.amount.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="flex justify-end mt-6">
                        <Button disabled>Add to Ledger</Button>
                    </div>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
