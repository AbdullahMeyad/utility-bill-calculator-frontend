import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { calculateBill, getConfig } from '../services/api';
import { CalculateRequest, CalculationResult, Config } from '../types';
import BillResult from './BillResult';
import { Loader2 } from 'lucide-react';

const BillCalculator: React.FC = () => {
  const [units, setUnits] = useState<string>('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [config, setConfig] = useState<Config | null>(null);
  const [configLoading, setConfigLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const configData = await getConfig();
        setConfig(configData);
      } catch (err) {
        setError('Failed to load configuration');
      } finally {
        setConfigLoading(false);
      }
    };

    fetchConfig();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!units) {
      setError('Please enter units consumed');
      return;
    }

    const unitsValue = parseFloat(units);
    if (isNaN(unitsValue) || unitsValue < 0) {
      setError('Please enter a valid positive number for units');
      return;
    }

    setLoading(true);
    try {
      const requestData: CalculateRequest = { units: unitsValue };
      const calculationResult = await calculateBill(requestData);
      setResult(calculationResult);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to calculate bill');
    } finally {
      setLoading(false);
    }
  };

  if (configLoading) {
    return (
      <div className="container mx-auto py-8 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">Utility Bill Calculator</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="units">Units Consumed</Label>
              <Input
                id="units"
                type="number"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                placeholder="Enter units consumed"
                min="0"
                step="0.01"
              />
              <p className="text-sm text-muted-foreground">
                Enter the number of units consumed
              </p>
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculating...
                </>
              ) : (
                'Calculate Bill'
              )}
            </Button>
          </form>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && <BillResult result={result} />}
        </CardContent>
      </Card>
    </div>
  );
};

export default BillCalculator;
