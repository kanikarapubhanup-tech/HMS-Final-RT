import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Search, Upload, Download, Eye, Plus, File } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const initialDocs = [
    {
        id: 1,
        title: "Hospital Policies v2.0",
        category: "Policy",
        type: "PDF",
        size: "2.5 MB",
        uploadDate: "2024-01-15",
        uploadedBy: "Admin",
        description: "Comprehensive guide to hospital policies including safety protocols, HR guidelines, and code of conduct for all staff members."
    },
    {
        id: 2,
        title: "Staff Handbook",
        category: "HR",
        type: "PDF",
        size: "1.2 MB",
        uploadDate: "2024-02-10",
        uploadedBy: "HR Dept",
        description: "Employee handbook detailing benefits, leave policies, and general employment information."
    },
    {
        id: 3,
        title: "Q1 Financial Report",
        category: "Finance",
        type: "XLSX",
        size: "4.8 MB",
        uploadDate: "2024-04-05",
        uploadedBy: "Finance Team",
        description: "Detailed financial report for the first quarter of 2024, including revenue, expenses, and budget variance analysis."
    }
];

const Documents = () => {
    const [docs, setDocs] = useState(initialDocs);
    const [searchTerm, setSearchTerm] = useState("");
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [selectedDoc, setSelectedDoc] = useState<typeof initialDocs[0] | null>(null);
    const { toast } = useToast();

    // Form State
    const [newDoc, setNewDoc] = useState({
        title: "",
        category: "",
        description: "",
        file: null as File | null
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setNewDoc({ ...newDoc, file: e.target.files[0] });
        }
    };

    const handleUpload = () => {
        if (!newDoc.title || !newDoc.category || !newDoc.file) {
            toast({
                title: "Missing Information",
                description: "Please fill in all required fields and select a file.",
                variant: "destructive"
            });
            return;
        }

        const fileSize = (newDoc.file.size / (1024 * 1024)).toFixed(2) + " MB";
        const fileType = newDoc.file.name.split('.').pop()?.toUpperCase() || "FILE";

        const newDocument = {
            id: docs.length + 1,
            title: newDoc.title,
            category: newDoc.category,
            type: fileType,
            size: fileSize,
            uploadDate: new Date().toISOString().split('T')[0],
            uploadedBy: "Current User", // Mock user
            description: newDoc.description || "No description provided."
        };

        setDocs([newDocument, ...docs]);
        setIsUploadOpen(false);
        setNewDoc({ title: "", category: "", description: "", file: null });

        toast({
            title: "Success",
            description: "Document uploaded successfully.",
        });
    };

    const filteredDocs = docs.filter(doc =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Documents</h1>
                    <p className="text-slate-500">Manage and access hospital documents securely.</p>
                </div>

                <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Upload className="mr-2 h-4 w-4" /> Upload Document
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Upload New Document</DialogTitle>
                            <DialogDescription>
                                Add a new document to the repository. Supported formats: PDF, DOCX, XLSX, JPG.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Document Title <span className="text-red-500">*</span></Label>
                                <Input
                                    id="title"
                                    placeholder="e.g., Annual Safety Report"
                                    value={newDoc.title}
                                    onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="category">Category <span className="text-red-500">*</span></Label>
                                <Select
                                    value={newDoc.category}
                                    onValueChange={(value) => setNewDoc({ ...newDoc, category: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Policy">Policy</SelectItem>
                                        <SelectItem value="Report">Report</SelectItem>
                                        <SelectItem value="Invoice">Invoice</SelectItem>
                                        <SelectItem value="Prescription">Prescription</SelectItem>
                                        <SelectItem value="HR">HR</SelectItem>
                                        <SelectItem value="Finance">Finance</SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="file">File <span className="text-red-500">*</span></Label>
                                <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer relative">
                                    <Input
                                        type="file"
                                        id="file"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={handleFileChange}
                                    />
                                    {newDoc.file ? (
                                        <div className="text-center">
                                            <File className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                                            <p className="text-sm font-medium text-slate-900">{newDoc.file.name}</p>
                                            <p className="text-xs text-slate-500">{(newDoc.file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                                            <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
                                            <p className="text-xs text-slate-500">Max file size: 10MB</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Brief description of the document context..."
                                    value={newDoc.description}
                                    onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
                            <Button onClick={handleUpload} className="bg-blue-600 hover:bg-blue-700 text-white">Upload</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <Card className="border-0 shadow-md">
                <CardHeader className="pb-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <CardTitle className="text-xl font-semibold">All Documents</CardTitle>
                        <div className="relative w-full sm:w-72">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="Search by title or category..."
                                className="pl-9 bg-slate-50 border-slate-200"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-slate-100 overflow-hidden">
                        <Table>
                            <TableHeader className="bg-slate-50">
                                <TableRow>
                                    <TableHead className="font-semibold text-slate-700">Title</TableHead>
                                    <TableHead className="font-semibold text-slate-700">Category</TableHead>
                                    <TableHead className="font-semibold text-slate-700">Type</TableHead>
                                    <TableHead className="font-semibold text-slate-700">Size</TableHead>
                                    <TableHead className="font-semibold text-slate-700">Upload Date</TableHead>
                                    <TableHead className="font-semibold text-slate-700">Uploaded By</TableHead>
                                    <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredDocs.length > 0 ? (
                                    filteredDocs.map((d) => (
                                        <TableRow key={d.id} className="hover:bg-slate-50/50">
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                                                        <FileText className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-medium text-slate-900">{d.title}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">
                                                    {d.category}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-slate-600 font-medium">{d.type}</TableCell>
                                            <TableCell className="text-slate-500 text-sm">{d.size}</TableCell>
                                            <TableCell className="text-slate-500 text-sm">{d.uploadDate}</TableCell>
                                            <TableCell className="text-slate-500 text-sm">{d.uploadedBy}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                                        onClick={() => setSelectedDoc(d)}
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-700">
                                                        <Download className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-24 text-center text-slate-500">
                                            No documents found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {/* Document Details Dialog */}
            <Dialog open={!!selectedDoc} onOpenChange={(open) => !open && setSelectedDoc(null)}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <span className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                <FileText className="h-4 w-4 text-blue-600" />
                            </span>
                            Document Details
                        </DialogTitle>
                    </DialogHeader>
                    {selectedDoc && (
                        <div className="grid gap-6 py-4">
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-medium text-slate-500">Title</h4>
                                    <p className="text-lg font-semibold text-slate-900">{selectedDoc.title}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-500">Category</h4>
                                        <p className="text-sm font-medium text-slate-900 mt-1">{selectedDoc.category}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-500">File Type</h4>
                                        <p className="text-sm font-medium text-slate-900 mt-1">{selectedDoc.type}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-500">File Size</h4>
                                        <p className="text-sm font-medium text-slate-900 mt-1">{selectedDoc.size}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-500">Uploaded On</h4>
                                        <p className="text-sm font-medium text-slate-900 mt-1">{selectedDoc.uploadDate}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-500">Uploaded By</h4>
                                        <p className="text-sm font-medium text-slate-900 mt-1">{selectedDoc.uploadedBy}</p>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-slate-500">Description</h4>
                                    <div className="mt-1 p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-700 leading-relaxed">
                                        {selectedDoc.description}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setSelectedDoc(null)}>Close</Button>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Download className="mr-2 h-4 w-4" /> Download File
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Documents;
