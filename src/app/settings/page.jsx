import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Settings = () => {
    return (
        <div className="p-5 w-full space-y-5">
            <h1 className="text-xl font-semibold">Settings</h1>
            <div className="space-y-5 rounded-sm">
                <div className="shadow-sm p-5 space-y-5">
                    <h1 className="font-medium">Personal Info</h1>
                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                            <Label>First name</Label>
                            <Input type="text" placeholder="First name" />
                        </div>
                        <div className="space-y-1">
                            <Label>Last name</Label>
                            <Input type="text" placeholder="Last name" />
                        </div>
                        <div className="space-y-1">
                            <Label>Phone</Label>
                            <Input type="number" placeholder="Phone no" />
                        </div>
                        <div className="space-y-1">
                            <Label>Email</Label>
                            <Input type="email" placeholder="Email" />
                        </div>
                    </div>
                </div>
                <div className="shadow-sm p-5 space-y-5">
                    <h1 className="font-medium">Business Info</h1>
                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                            <Label>Business Name</Label>
                            <Input type="text" placeholder="Business name" />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Business Type</Label>
                            <Input type="text" placeholder="e.g. Retail, Services, IT" />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Website</Label>
                            <Input type="url" placeholder="https://example.com" />
                        </div>
                        <div className="space-y-1.5">
                            <Label>GST / Tax ID</Label>
                            <Input type="text" placeholder="GSTIN / Tax ID" />
                        </div>

                        {/* Address Section */}
                        <div className="col-span-2 grid grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <Label>Street</Label>
                                <Input type="text" placeholder="Street address" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>City</Label>
                                <Input type="text" placeholder="City" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>State</Label>
                                <Input type="text" placeholder="State" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Zip Code</Label>
                                <Input type="text" placeholder="Zip code" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Country</Label>
                                <Input type="text" placeholder="Country" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
export default Settings;