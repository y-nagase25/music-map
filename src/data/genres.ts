export type Genre = {
	id: string;
	label: string;
	description: string;
	parent?: string; // For hierarchical relationships
	influences?: string[]; // For additional connections
};

export const genres: Genre[] = [
	{
		id: "rock",
		label: "Rock",
		description:
			'A genre of popular music that originated as "rock and roll" in the United States in the 1950s.',
	},
	{
		id: "jazz",
		label: "Jazz",
		description:
			"A music genre that originated in the African-American communities of New Orleans, Louisiana, United States, in the late 19th and early 20th centuries.",
	},
	{
		id: "blues",
		label: "Blues",
		description:
			"A music genre and musical form which was originated in the Deep South of the United States around the 1860s by African-Americans.",
	},
	{
		id: "classic-rock",
		label: "Classic Rock",
		description:
			"A radio format which developed from the album-oriented rock (AOR) format in the early 1980s.",
		parent: "rock",
		influences: ["blues"],
	},
	{
		id: "punk",
		label: "Punk Rock",
		description:
			"A rock music genre that developed in the mid-1970s in the United States, United Kingdom, and Australia.",
		parent: "rock",
	},
	{
		id: "heavy-metal",
		label: "Heavy Metal",
		description:
			"A genre of rock music that developed in the late 1960s and early 1970s, largely in the United Kingdom and the United States.",
		parent: "rock",
		influences: ["blues", "classic-rock"],
	},
	{
		id: "electronic",
		label: "Electronic",
		description:
			"Music that employs electronic musical instruments, digital instruments, or circuitry-based music technology.",
	},
	{
		id: "techno",
		label: "Techno",
		description:
			"A form of electronic dance music that emerged in Detroit, Michigan, in the United States during the mid-to-late 1980s.",
		parent: "electronic",
	},
	{
		id: "house",
		label: "House",
		description:
			"A genre of electronic dance music characterized by a repetitive four-on-the-floor beat and a typical tempo of 120 to 130 beats per minute.",
		parent: "electronic",
	},
	{
		id: "hip-hop",
		label: "Hip Hop",
		description:
			"A culture and art movement that was created by African Americans, Latino Americans and Caribbean Americans in the Bronx, New York City.",
		influences: ["jazz", "blues"],
	},
];
