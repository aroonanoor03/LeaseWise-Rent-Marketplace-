import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AdminGenericPage = ({ title }: { title: string }) => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-[#121358] to-[#2F578A] bg-clip-text text-transparent">
                    {title}
                </h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Module Under Construction</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500">
                        <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-3xl">
                            🚧
                        </div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">Coming Soon</h3>
                        <p className="max-w-md">
                            The {title} module is part of the Operations Hub roadmap but hasn't been implemented in this demo yet.
                            <br />
                            (See <b>implementation_plan.md</b> for details).
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminGenericPage;
