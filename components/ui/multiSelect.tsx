"use client";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { frameworks } from "@/placholderData";
import { Field, FieldLabel } from "./field";
import { ChevronsUpDown } from "lucide-react";
const MultiSelect = () => {
	const [tags, setTags] = useState<string[]>([]);

	function handleChange(val: string) {
		setTags((prev) =>
			prev.includes(val)
				? prev.filter((tag) => tag !== val)
				: [...prev, val]
		);
	}

	return (
		<>
			<Popover>
				<PopoverTrigger asChild>
					<Button
						className="justify-between"
						variant="outline"
						role="combobox"
					>
						{!!tags.length ? (
							tags.length > 4 ? (
								<span className="font-normal">
									{tags.length} Selected
								</span>
							) : (
								<span className="flex items-center gap-1">
									{tags.map((tag) => (
										<span
											className="border border-dashed border-input px-2 rounded-md"
											key={tag}
										>
											{tag}
										</span>
									))}
								</span>
							)
						) : (
							"Select Tags"
						)}
						<ChevronsUpDown />
					</Button>
				</PopoverTrigger>
				<PopoverContent className="p-0">
					<Command>
						<CommandInput placeholder="Search Tags" />
						<CommandList>
							<CommandEmpty>No Tags selected yet</CommandEmpty>
							<CommandGroup>
								{frameworks.map((fw) => (
									<CommandItem
										key={fw.value}
										value={fw.value}
										asChild
									>
										<Field orientation={"horizontal"}>
											<Checkbox
												id={fw.value}
												name={fw.value}
												checked={tags.includes(
													fw.value
												)}
												onCheckedChange={() =>
													handleChange(fw.value)
												}
											/>
											<FieldLabel
												className="font-normal"
												htmlFor={fw.value}
											>
												{fw.label}
											</FieldLabel>
										</Field>
									</CommandItem>
								))}
							</CommandGroup>
						</CommandList>
					</Command>
				</PopoverContent>
			</Popover>
		</>
	);
};

export default MultiSelect;
