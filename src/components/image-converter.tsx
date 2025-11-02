"use client";

import { useState, useRef, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { UploadCloud, Download, Loader2, X, RefreshCw } from "lucide-react";
import Image from "next/image";
import { convertImage, type ConvertState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const initialState: ConvertState = {
  success: false,
  message: "",
};

function SubmitButton({ status }: { status: "idle" | "preview" | "success" }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      size="lg"
      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
      disabled={pending || status !== "preview"}
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Converting...
        </>
      ) : (
        "Convert Image"
      )}
    </Button>
  );
}

export function ImageConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [targetFormat, setTargetFormat] = useState<string>("png");
  const [status, setStatus] = useState<"idle" | "preview" | "success">(
    "idle"
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const [state, formAction] = useFormState(convertImage, initialState);
  const { pending } = useFormStatus();

  useEffect(() => {
    if (previewUrl) {
      return () => URL.revokeObjectURL(previewUrl);
    }
  }, [previewUrl]);

  useEffect(() => {
    if (!state.message) return;

    if (state.success) {
      setStatus("success");
      toast({
        title: "Success!",
        description: state.message,
      });
    } else {
      setStatus("preview");
      toast({
        title: "Conversion Failed",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      setStatus("preview");
    } else if (selectedFile) {
      toast({
        title: "Invalid File",
        description: "Please select a valid image file.",
        variant: "destructive",
      });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) =>
    e.preventDefault();
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleFileChange(e.dataTransfer.files[0]);
  };

  const handleReset = () => {
    setFile(null);
    setPreviewUrl(null);
    setStatus("idle");
    formRef.current?.reset();
    state.message = "";
    state.success = false;
  };

  const handleDownload = () => {
    if (previewUrl && file) {
      const a = document.createElement("a");
      a.href = previewUrl;
      const name =
        file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
      a.download = `${name}_converted.${targetFormat}`;
      document.body.appendChild(a);
a.click();
      document.body.removeChild(a);
    }
  };

  const action = (formData: FormData) => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload an image before converting.",
        variant: "destructive",
      });
      return;
    }
    formData.set("file", file);
    formAction(formData);
  };

  const formats = ["png", "jpeg", "gif", "webp", "bmp", "ico"];

  const isConverting = pending;

  return (
    <Card className="w-full max-w-lg mx-auto shadow-2xl bg-card/80 backdrop-blur-sm border-border/20">
      <CardContent className="p-6">
        <form ref={formRef} action={action} className="space-y-6">
          {status === "idle" && (
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer border-muted hover:border-accent hover:bg-accent/10 transition-colors"
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-muted-foreground">
                  PNG, JPG, GIF, etc.
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) =>
                  handleFileChange(e.target.files?.[0] || null)
                }
              />
            </div>
          )}

          {(status === "preview" || status === "success") && previewUrl && (
            <div className="relative w-full h-64 group">
              <Image
                src={previewUrl}
                alt="Image preview"
                fill
                className={cn(
                  "object-contain rounded-lg transition-all duration-300",
                  isConverting && "blur-sm scale-105"
                )}
              />
              {isConverting && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                  <Loader2 className="w-12 h-12 text-accent animate-spin" />
                </div>
              )}
              {status !== "idle" && !isConverting && (
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handleReset}
                  type="button"
                >
                  <X className="w-4 h-4" />
                  <span className="sr-only">Remove</span>
                </Button>
              )}
            </div>
          )}

          {status === "preview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <div className="space-y-2">
                <label
                  htmlFor="format"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Convert to
                </label>
                <Select
                  name="format"
                  defaultValue={targetFormat}
                  onValueChange={setTargetFormat}
                  disabled={isConverting}
                >
                  <SelectTrigger id="format">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formats.map((f) => (
                      <SelectItem key={f} value={f}>
                        {f.toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <SubmitButton status={status} />
            </div>
          )}

          {status === "success" && (
            <div className="text-center space-y-4 p-4 bg-green-500/10 rounded-lg">
              <h3 className="text-xl font-semibold text-green-400">
                Conversion Successful!
              </h3>
              <div className="flex gap-4 justify-center">
                <Button onClick={handleDownload} size="lg" type="button">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReset}
                  size="lg"
                  type="button"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Convert Another
                </Button>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
