"use client";

import { useEffect, useState } from "react";
import { Building2, MapPin, LocateFixed } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { api, ApiClientError } from "@/lib/api";
import { Hospital } from "@/types";
import { useGeolocation } from "@/hooks/use-geolocation";

export default function HospitalSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const { getLocation, loading: locating } = useGeolocation();

  const [form, setForm] = useState({
    name: "",
    address: "",
    latitude: "",
    longitude: "",
    radiusMeters: "",
  });

  useEffect(() => {
    api
      .get<Hospital>("/hospital")
      .then((h) => {
        setHospital(h);
        setForm({
          name: h.name,
          address: h.address ?? "",
          latitude: String(h.latitude),
          longitude: String(h.longitude),
          radiusMeters: String(h.radiusMeters),
        });
      })
      .catch((err) =>
        toast.error(
          err instanceof ApiClientError
            ? err.message
            : "Failed to load hospital settings",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleUseCurrentLocation() {
    try {
      const coords = await getLocation();
      setForm((f) => ({
        ...f,
        latitude: String(coords.latitude),
        longitude: String(coords.longitude),
      }));
      toast.success("Location captured from your current position");
    } catch {
      // error already toasted via hook's error state if desired
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.patch<Hospital>("/hospital", {
        name: form.name,
        address: form.address || undefined,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        radiusMeters: Number(form.radiusMeters),
      });
      setHospital(updated);
      toast.success("Hospital settings updated");
    } catch (err) {
      toast.error(
        err instanceof ApiClientError ? err.message : "Failed to save settings",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-2xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Hospital settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Configure your hospital&apos;s location and clock-in radius.
        </p>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <CardTitle className="text-base">General</CardTitle>
              <CardDescription>
                Your hospital&apos;s name and address.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="space-y-1.5">
              <Label>Hospital name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label>Address</Label>
              <Input
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                placeholder="Optional"
              />
            </div>

            <div className="pt-2 border-t border-border">
              <div className="flex items-center justify-between pt-4 pb-1">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <p className="text-sm font-semibold">Clock-in geofence</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleUseCurrentLocation}
                  loading={locating}
                >
                  <LocateFixed className="h-3.5 w-3.5" /> Use current location
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                Staff must be within this radius of the coordinates below to
                clock in or out.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Latitude</Label>
                  <Input
                    type="number"
                    step="any"
                    value={form.latitude}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, latitude: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Longitude</Label>
                  <Input
                    type="number"
                    step="any"
                    value={form.longitude}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, longitude: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5 mt-4">
                <Label>Radius (meters)</Label>
                <Input
                  type="number"
                  min={10}
                  max={5000}
                  value={form.radiusMeters}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, radiusMeters: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <Button type="submit" loading={saving}>
              Save changes
            </Button>
          </form>
        </CardContent>
      </div>
    </div>
  );
}
