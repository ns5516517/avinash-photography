import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import av1 from "@/public/av2.jpg";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { categories } from "@/placholderData";

import MultiSelect from "@/components/ui/multiSelect";

const AddGalleryImage = () => {
	return (
		<>
			<div className="grid grid-cols-2 gap-8">
				<FieldGroup>
					<FieldSet>
						<FieldLegend>Add Image</FieldLegend>
						<FieldDescription>
							Add your all images here
						</FieldDescription>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor="title">Title</FieldLabel>
								<Input
									type="text"
									placeholder="Enter image Title"
									name="title"
									id="title"
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="description">
									Description
								</FieldLabel>
								<Textarea
									placeholder="Enter image Description"
									name="description"
									id="description"
								/>
							</Field>
							<div className="grid grid-cols-2 gap-4">
								<Field>
									<FieldLabel htmlFor="category">
										Categories
									</FieldLabel>
									<Select name="catgeory">
										<SelectTrigger id="category">
											<SelectValue placeholder="Select Category" />
										</SelectTrigger>
										<SelectContent>
											{categories.map((cat) => (
												<SelectItem
													key={cat.id}
													value={cat.id.toString()}
												>
													{cat.name}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</Field>
								<Field>
									<FieldLabel htmlFor="tags">Tags</FieldLabel>
									<MultiSelect />
								</Field>
							</div>
						</FieldGroup>
					</FieldSet>
				</FieldGroup>
				<AspectRatio
					ratio={1}
					className="bg-muted rounded-lg overflow-hidden"
				>
					<Image
						src={av1}
						alt="..."
						fetchPriority="low"
						className="size-full object-cover"
					/>
				</AspectRatio>
			</div>
		</>
	);
};

export default AddGalleryImage;
