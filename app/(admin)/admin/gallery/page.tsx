import { Button } from "@/components/ui/button";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemGroup,
	ItemTitle,
} from "@/components/ui/item";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function Page() {
	return (
		<>
			<ItemGroup>
				<Item>
					<ItemContent>
						<ItemTitle className="text-2xl">
							Here your Gallery Listing
						</ItemTitle>
						<ItemDescription>
							Manage your gallery Listing here
						</ItemDescription>
					</ItemContent>
					<ItemActions>
						<Button
							variant={"default"}
							asChild
						>
							<Link href={"/admin/gallery/add"}>
								<PlusCircle />
								Add Image
							</Link>
						</Button>
					</ItemActions>
				</Item>
			</ItemGroup>
		</>
	);
}
