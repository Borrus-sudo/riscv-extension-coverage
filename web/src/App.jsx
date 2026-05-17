import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Dict from '@/components/Extensions';
import Instructions from '@/components/Instructions';
import Graph from '@/components/Graph';
import Coverage from '@/components/Coverage';

export default function App() {
    return (
        <div className="min-h-screen bg-background text-foreground px-6 py-10">
            <div className="mx-auto w-full max-w-4xl space-y-6 text-center">
                <header className="space-y-2">
                    <h1 className="text-3xl sm:text-4xl font-heading">
                        Extension Explorer
                    </h1>
                </header>

                <Tabs defaultValue="extensions" className="w-full">
                    <div className="flex justify-center">
                        <TabsList className="w-full max-w-3xl">
                            <TabsTrigger value="extensions" className="flex-1">
                                Extensions
                            </TabsTrigger>
                            <TabsTrigger
                                value="instructions"
                                className="flex-1"
                            >
                                Instructions
                            </TabsTrigger>
                            <TabsTrigger value="graph" className="flex-1">
                                Graph
                            </TabsTrigger>
                            <TabsTrigger
                                value="instruct_dict_vs_manual"
                                className="flex-1"
                            >
                                Coverage
                            </TabsTrigger>
                        </TabsList>
                    </div>
                    <TabsContent value="extensions" className="mt-6">
                        <Dict />
                    </TabsContent>
                    <TabsContent value="instructions" className="mt-6">
                        <Instructions />
                    </TabsContent>
                    <TabsContent value="graph" className="mt-6">
                        <Graph />
                    </TabsContent>
                    <TabsContent
                        value="instruct_dict_vs_manual"
                        className="mt-6"
                    >
                        <Coverage />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
