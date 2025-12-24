import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableRow } from '../components/ui/table';
import { jsPDF } from 'jspdf';
import { Download } from 'lucide-react';
import { CalculationResult } from '../types';

interface BillResultProps {
  result: CalculationResult;
}

const BillResult: React.FC<BillResultProps> = ({ result }) => {
  const generatePDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('Utility Bill', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 30);
    
    // Bill details
    let yPos = 50;
    doc.text(`Units Consumed: ${result.units}`, 20, yPos);
    yPos += 10;
    doc.text(`Rate per Unit: $${result.ratePerUnit.toFixed(4)}`, 20, yPos);
    yPos += 15;
    
    doc.text('Bill Breakdown:', 20, yPos);
    yPos += 10;
    
    doc.text(`Subtotal: $${result.subtotal.toFixed(2)}`, 30, yPos);
    yPos += 10;
    doc.text(`VAT (${result.vatPercentage}%): $${result.vatAmount.toFixed(2)}`, 30, yPos);
    yPos += 10;
    doc.text(`Service Charge: $${result.serviceCharge.toFixed(2)}`, 30, yPos);
    yPos += 15;
    
    // Fix the font setting
    doc.setFont(undefined as any, 'bold');
    doc.text(`Total Amount: $${result.total.toFixed(2)}`, 20, yPos);
    
    doc.save('utility-bill.pdf');
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="text-xl text-center">Bill Calculation Result</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Units Consumed</TableCell>
              <TableCell className="text-right">{result.units}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Rate per Unit</TableCell>
              <TableCell className="text-right">${result.ratePerUnit.toFixed(4)}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Subtotal</TableCell>
              <TableCell className="text-right">${result.subtotal.toFixed(2)}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">VAT ({result.vatPercentage}%)</TableCell>
              <TableCell className="text-right">${result.vatAmount.toFixed(2)}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Service Charge</TableCell>
              <TableCell className="text-right">${result.serviceCharge.toFixed(2)}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-bold text-lg">Total Amount</TableCell>
              <TableCell className="text-right font-bold text-lg">
                ${result.total.toFixed(2)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        
        <div className="mt-6 flex justify-center">
          <Button onClick={generatePDF} className="w-full sm:w-auto">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BillResult;
