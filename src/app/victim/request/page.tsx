"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { prioritizeEmergencyRequest } from "@/ai/flows/prioritize-emergency-request";
import { recommendResources } from "@/ai/flows/recommend-resources";
import { Shield, Loader2, AlertCircle, Camera } from "lucide-react";
import { PriorityBadge } from "@/components/dashboard/priority-badge";

export default function VictimRequestPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      disasterType: formData.get("disasterType") as string,
      severityLevel: formData.get("severity") as any,
      affectedPeopleCount: parseInt(formData.get("people") as string),
      medicalNeeds: formData.get("medical") === "on",
      foodNeeds: formData.get("food") === "on",
      waterNeeds: formData.get("water") === "on",
      childrenInvolved: formData.get("children") === "on",
      elderlyInvolved: formData.get("elderly") === "on",
      additionalNotes: formData.get("notes") as string,
    };

    try {
      // 1. Prioritize using AI
      const priority = await prioritizeEmergencyRequest({
        medicalNeeds: data.medicalNeeds,
        elderlyInvolved: data.elderlyInvolved,
        childrenInvolved: data.childrenInvolved,
        numberOfAffectedPeople: data.affectedPeopleCount,
        foodShortage: data.foodNeeds,
        waterShortage: data.waterNeeds,
        disasterSeverity: data.severityLevel as any,
        additionalNotes: data.additionalNotes
      });

      // 2. Recommend resources
      const recommendations = await recommendResources({
        disasterType: data.disasterType,
        severityLevel: priority.priority,
        affectedPeopleCount: data.affectedPeopleCount,
        medicalNeeds: data.medicalNeeds,
        foodNeeds: data.foodNeeds,
        waterNeeds: data.waterNeeds,
        childrenInvolved: data.childrenInvolved,
        elderlyInvolved: data.elderlyInvolved,
        additionalNotes: data.additionalNotes
      });

      setAiResult({ priority, recommendations });
      setSubmitted(true);
      toast({
        title: "Request Submitted",
        description: "AI has triaged your request. Emergency teams have been notified.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to process request. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted && aiResult) {
    return (
      <DashboardLayout role="victim" userName="Emily White">
        <div className="max-w-2xl mx-auto py-12">
          <Card className="bg-zinc-900 border-primary shadow-[0_0_30px_rgba(41,121,255,0.2)]">
            <CardHeader className="text-center pb-8 border-b border-white/5">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl font-headline font-bold">Request Transmitted</CardTitle>
              <CardDescription className="text-lg">AI triage complete. Help is being coordinated.</CardDescription>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">AI ASSIGNED PRIORITY</h3>
                <div className="flex items-center gap-4">
                  <PriorityBadge level={aiResult.priority.priority} className="text-xl py-2 px-6" />
                  <p className="text-zinc-300 text-sm leading-relaxed">{aiResult.priority.reasoning}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">RECOMMENDED ALLOCATIONS</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {aiResult.recommendations.recommendations.map((rec: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-zinc-300">{rec.resource}</span>
                      <span className="font-bold text-primary">{rec.quantity} {rec.unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full bg-primary h-12 text-white" asChild>
                <a href="/victim/dashboard">Track Real-time Status</a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="victim" userName="Emily White">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-headline font-bold text-white mb-2">Emergency Request</h2>
          <p className="text-zinc-400">Provide details about your situation. Our AI will prioritize and route help to you immediately.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="bg-zinc-900 border-white/5">
                <CardHeader>
                  <CardTitle className="text-xl">Disaster Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-400">Type of Disaster</Label>
                    <Select name="disasterType" required>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Flood">Flood</SelectItem>
                        <SelectItem value="Earthquake">Earthquake</SelectItem>
                        <SelectItem value="Fire">Fire</SelectItem>
                        <SelectItem value="Cyclone">Cyclone</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-400">Severity Level</Label>
                    <Select name="severity" required>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder="How bad is it?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Minor">Minor</SelectItem>
                        <SelectItem value="Moderate">Moderate</SelectItem>
                        <SelectItem value="Severe">Severe</SelectItem>
                        <SelectItem value="Catastrophic">Catastrophic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-400">Number of Affected People</Label>
                    <Input name="people" type="number" min="1" required className="bg-white/5 border-white/10 text-white" placeholder="e.g. 4" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-white/5">
                <CardHeader>
                  <CardTitle className="text-xl">Situation Photo (Optional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-zinc-500 hover:text-white hover:border-primary transition-all cursor-pointer">
                    <Camera className="w-10 h-10 mb-2" />
                    <span className="text-sm font-medium">Click to upload photo</span>
                    <span className="text-xs mt-1">Help responders understand the environment</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-zinc-900 border-white/5">
                <CardHeader>
                  <CardTitle className="text-xl">Immediate Needs</CardTitle>
                  <CardDescription>Select all that apply for AI triage</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="medical" name="medical" className="border-white/20 data-[state=checked]:bg-primary" />
                    <Label htmlFor="medical" className="text-white font-medium">Immediate Medical Needs</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox id="food" name="food" className="border-white/20 data-[state=checked]:bg-primary" />
                    <Label htmlFor="food" className="text-white font-medium">Food Shortage</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox id="water" name="water" className="border-white/20 data-[state=checked]:bg-primary" />
                    <Label htmlFor="water" className="text-white font-medium">Water Shortage</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox id="children" name="children" className="border-white/20 data-[state=checked]:bg-primary" />
                    <Label htmlFor="children" className="text-white font-medium">Children Involved</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Checkbox id="elderly" name="elderly" className="border-white/20 data-[state=checked]:bg-primary" />
                    <Label htmlFor="elderly" className="text-white font-medium">Elderly People Involved</Label>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-white/5">
                <CardHeader>
                  <CardTitle className="text-xl">Additional Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea name="notes" className="bg-white/5 border-white/10 text-white min-h-[120px]" placeholder="Specific details (e.g. trapped on 2nd floor, nearby landmarks)..." />
                </CardContent>
              </Card>

              <Button type="submit" disabled={loading} className="w-full h-14 text-lg font-bold bg-primary text-white hover:bg-primary/90 rounded-xl shadow-[0_0_20px_rgba(41,121,255,0.4)]">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    AI AGENTS PROCESSING...
                  </>
                ) : (
                  "TRANSMIT EMERGENCY REQUEST"
                )}
              </Button>
              <p className="text-center text-xs text-zinc-500 italic flex items-center justify-center gap-1">
                <AlertCircle className="w-3 h-3" /> Encrypted secure connection to Emergency Command
              </p>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
