import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert'
import { getConfig, updateConfig } from '../services/api';
import { Config, UpdateConfigRequest } from '../types';
import { Loader2 } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const [adminKey, setAdminKey] = useState<string>('');
  const [ratePerUnit, setRatePerUnit] = useState<string>('');
  const [vatPercentage, setVatPercentage] = useState<string>('');
  const [serviceCharge, setServiceCharge] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [fetching, setFetching] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [config, setConfig] = useState<Config | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const configData = await getConfig();
        setConfig(configData);
        setRatePerUnit(configData.ratePerUnit.toString());
        setVatPercentage(configData.vatPercentage.toString());
        setServiceCharge(configData.serviceCharge.toString());
      } catch (err) {
        setError('Failed to load current configuration');
      } finally {
        setFetching(false);
      }
    };

    fetchConfig();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!adminKey) {
      setError('Please enter admin key');
      return;
    }

    const rate = parseFloat(ratePerUnit);
    const vat = parseFloat(vatPercentage);
    const charge = parseFloat(serviceCharge);

    if (isNaN(rate) || rate < 0) {
      setError('Please enter a valid rate per unit');
      return;
    }

    if (isNaN(vat) || vat < 0 || vat > 100) {
      setError('VAT percentage must be between 0 and 100');
      return;
    }

    if (isNaN(charge) || charge < 0) {
      setError('Please enter a valid service charge');
      return;
    }

    setLoading(true);
    try {
      const updateData: UpdateConfigRequest = {
        ratePerUnit: rate,
        vatPercentage: vat,
        serviceCharge: charge,
      };

      await updateConfig(updateData, adminKey);
      setSuccess('Configuration updated successfully!');
      
      // Refresh config
      const configData = await getConfig();
      setConfig(configData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update configuration');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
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
          <CardTitle className="text-2xl text-center">Admin Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">Current Configuration</h3>
            {config && (
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Rate per Unit:</span> ${config.ratePerUnit.toFixed(4)}</p>
                <p><span className="font-medium">VAT Percentage:</span> {config.vatPercentage}%</p>
                <p><span className="font-medium">Service Charge:</span> ${config.serviceCharge.toFixed(2)}</p>
                <p><span className="font-medium">Last Updated:</span> {new Date(config.createdAt).toLocaleString()}</p>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="adminKey">Admin Key</Label>
              <Input
                id="adminKey"
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter admin key"
              />
              <p className="text-sm text-muted-foreground">
                Enter admin key to make changes
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="ratePerUnit">Rate per Unit ($)</Label>
              <Input
                id="ratePerUnit"
                type="number"
                value={ratePerUnit}
                onChange={(e) => setRatePerUnit(e.target.value)}
                placeholder="0.0000"
                min="0"
                step="0.0001"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="vatPercentage">VAT Percentage (%)</Label>
              <Input
                id="vatPercentage"
                type="number"
                value={vatPercentage}
                onChange={(e) => setVatPercentage(e.target.value)}
                placeholder="0"
                min="0"
                max="100"
                step="0.01"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="serviceCharge">Service Charge ($)</Label>
              <Input
                id="serviceCharge"
                type="number"
                value={serviceCharge}
                onChange={(e) => setServiceCharge(e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Configuration'
              )}
            </Button>
          </form>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mt-4">
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPanel;
