import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BanknoteArrowUp } from "lucide-react";


const Home = () => {
    return (
        <div className="min-h-screen w-full">
            <div className="w-full p-10 space-y-5">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold">Good Afternoon, <span className="text-indigo-800">Nithin!</span> </h1>
                    <p className="text-[#666] font-normal">You’re almost at your goal — keep up the great work tracking your progress here.</p>
                </div>
                <div className="border p-5 w-full grid grid-cols-4">
                    <div className="space-y-2 border-r">
                        <div className="flex items-center gap-1 text-[#555]">
                            <div className="inline-block p-1.5 rounded-full bg-indigo-50"><BanknoteArrowUp className="text-indigo-800" size={18} /></div>
                            <p className="text-sm">Gross Sales</p>
                        </div>
                        <div>
                            <h2 className="text-[24px] font-semibold tracking-wider text-black">$22,000</h2>
                            <p className="font-semibold text-black text-sm"> 26% <span className="text-[#666] text-xs">+1.42K today</span></p>
                        </div>
                    </div>
                    <div className="pl-5 space-y-2 border-r">
                        <div className="flex items-center gap-1 text-[#555]">
                            <div className="inline-block p-1.5 rounded-full bg-indigo-50"><BanknoteArrowUp className="text-indigo-800" size={18} /></div>
                            <p className="text-sm">Average Sales</p>
                        </div>
                        <div>
                            <h2 className="text-[24px] font-semibold tracking-wider text-black">$22,000</h2>
                            <p className="font-semibold text-black text-sm"> 26% <span className="text-[#666] text-xs">+1.42K today</span></p>
                        </div>
                    </div>
                    <div className="pl-5 space-y-2 border-r">
                        <div className="flex items-center gap-1 text-[#555]">
                            <div className="inline-block p-1.5 rounded-full bg-indigo-50"><BanknoteArrowUp className="text-indigo-800" size={18} /></div>
                            <p className="text-sm">New Sales</p>
                        </div>
                        <div>
                            <h2 className="text-[24px] font-semibold tracking-wider text-black">$22,000</h2>
                            <p className="font-semibold text-black text-sm"> 26% <span className="text-[#666] text-xs">+1.42K today</span></p>
                        </div>
                    </div>
                    <div className="pl-5 space-y-2">
                        <div className="flex items-center gap-1 text-[#555]">
                            <div className="inline-block p-1.5 rounded-full bg-indigo-50"><BanknoteArrowUp className="text-indigo-800" size={18} /></div>
                            <p className="text-sm">Gross Profits</p>
                        </div>
                        <div>
                            <h2 className="text-[24px] font-semibold tracking-wider text-black">$22,000</h2>
                            <p className="font-semibold text-black text-sm"> 26% <span className="text-[#666] text-xs">+1.42K today</span></p>
                        </div>
                    </div>
                </div>
                <div className="border p-5 space-y-5">
                    <h1 className="p-5 pb-0">Top products</h1>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product name</TableHead>
                                <TableHead>Supplier</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead>Sales</TableHead>
                                <TableHead>Batch Tracked</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>OPPO K10</TableCell>
                                <TableCell>Raj</TableCell>
                                <TableCell>370</TableCell>
                                <TableCell>223</TableCell>
                                <TableCell>38679724</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>OPPO K10</TableCell>
                                <TableCell>Raj</TableCell>
                                <TableCell>370</TableCell>
                                <TableCell>223</TableCell>
                                <TableCell>38679724</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>OPPO K10</TableCell>
                                <TableCell>Raj</TableCell>
                                <TableCell>370</TableCell>
                                <TableCell>223</TableCell>
                                <TableCell>38679724</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    )
}
export default Home;