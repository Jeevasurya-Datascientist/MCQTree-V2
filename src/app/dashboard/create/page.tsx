import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FileText, Upload, Camera, Search, PenSquare } from 'lucide-react';
import { CreateMcqForm } from './create-mcq-form';

export default function CreatePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5">
          <TabsTrigger value="text"><FileText className="mr-2 h-4 w-4"/> From Text</TabsTrigger>
          <TabsTrigger value="document"><Upload className="mr-2 h-4 w-4"/> From Document</TabsTrigger>
          <TabsTrigger value="camera"><Camera className="mr-2 h-4 w-4"/> From Camera</TabsTrigger>
          <TabsTrigger value="search"><Search className="mr-2 h-4 w-4"/> With Search</TabsTrigger>
          <TabsTrigger value="manual"><PenSquare className="mr-2 h-4 w-4"/> Manual</TabsTrigger>
        </TabsList>

        <TabsContent value="text">
          <Card>
            <CardHeader>
              <CardTitle>Generate from Pasted Text</CardTitle>
              <CardDescription>
                Paste any text below, and our AI will generate multiple-choice
                questions based on the content.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CreateMcqForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="document">
          <Card>
            <CardHeader>
              <CardTitle>Generate from Document</CardTitle>
              <CardDescription>
                Upload a document (PDF, DOCX) to generate questions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground">Feature coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="camera">
          <Card>
            <CardHeader>
              <CardTitle>Generate from Camera Photo</CardTitle>
              <CardDescription>
                Use your device's camera to take a picture of text.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground">Feature coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="search">
          <Card>
            <CardHeader>
              <CardTitle>Generate with Google Search</CardTitle>
              <CardDescription>
                Enter a topic and let AI find information and create questions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground">Feature coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="manual">
          <Card>
            <CardHeader>
              <CardTitle>Manual Question Editor</CardTitle>
              <CardDescription>
                Create your questions and options from scratch.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground">Feature coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
