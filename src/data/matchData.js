const matchData = [
	// --- JUNE 26 ---
	{ id: 1, stage: "Group Stage", date: "Fri, 26 Jun", group: "Group E", time: "1:30 am", team1: "Curaçao", team2: "Ivory Coast" },
	{ id: 2, stage: "Group Stage", date: "Fri, 26 Jun", group: "Group E", time: "1:30 am", team1: "Ecuador", team2: "Germany" },
	{ id: 3, stage: "Group Stage", date: "Fri, 26 Jun", group: "Group F", time: "4:30 am", team1: "Tunisia", team2: "Netherlands" },
	{ id: 4, stage: "Group Stage", date: "Fri, 26 Jun", group: "Group F", time: "4:30 am", team1: "Japan", team2: "Sweden" },
	{ id: 5, stage: "Group Stage", date: "Fri, 26 Jun", group: "Group D", time: "7:30 am", team1: "Türkiye", team2: "USA" },
	{ id: 6, stage: "Group Stage", date: "Fri, 26 Jun", group: "Group D", time: "7:30 am", team1: "Paraguay", team2: "Australia" },
  
	// --- JUNE 27 ---
	{ id: 7, stage: "Group Stage", date: "Sat, 27 Jun", group: "Group I", time: "12:30 am", team1: "Norway", team2: "France" },
	{ id: 8, stage: "Group Stage", date: "Sat, 27 Jun", group: "Group I", time: "12:30 am", team1: "Senegal", team2: "Iraq" },
	{ id: 9, stage: "Group Stage", date: "Sat, 27 Jun", group: "Group H", time: "5:30 am", team1: "Cabo Verde", team2: "Saudi Arabia" },
	{ id: 10, stage: "Group Stage", date: "Sat, 27 Jun", group: "Group H", time: "5:30 am", team1: "Uruguay", team2: "Spain" },
	{ id: 11, stage: "Group Stage", date: "Sat, 27 Jun", group: "Group G", time: "8:30 am", team1: "New Zealand", team2: "Belgium" },
	{ id: 12, stage: "Group Stage", date: "Sat, 27 Jun", group: "Group G", time: "8:30 am", team1: "Egypt", team2: "Iran" },

	// --- JUNE 28 ---
	{ id: 13, stage: "Group Stage", date: "Sun, 28 Jun", group: "Group L", time: "2:30 am", team1: "Panama", team2: "England" },
	{ id: 14, stage: "Group Stage", date: "Sun, 28 Jun", group: "Group L", time: "2:30 am", team1: "Croatia", team2: "Ghana" },
	{ id: 15, stage: "Group Stage", date: "Sun, 28 Jun", group: "Group K", time: "5:00 am", team1: "Colombia", team2: "Portugal" },
	{ id: 16, stage: "Group Stage", date: "Sun, 28 Jun", group: "Group K", time: "5:00 am", team1: "DR Congo", team2: "Uzbekistan" },
	{ id: 17, stage: "Group Stage", date: "Sun, 28 Jun", group: "Group J", time: "7:30 am", team1: "Algeria", team2: "Austria" },
	{ id: 18, stage: "Group Stage", date: "Sun, 28 Jun", group: "Group J", time: "7:30 am", team1: "Jordan", team2: "Argentina" },

	// --- ROUND OF 32 ---
	{ id: 19, stage: "Round of 32", date: "Mon, 29 Jun", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
	{ id: 20, stage: "Round of 32", date: "Mon, 29 Jun", group: "Knockout", time: "10:30 pm", team1: "TBD", team2: "TBD" },
	{ id: 21, stage: "Round of 32", date: "Tue, 30 Jun", group: "Knockout", time: "2:00 am", team1: "TBD", team2: "TBD" },
	{ id: 22, stage: "Round of 32", date: "Tue, 30 Jun", group: "6:30 am", time: "6:30 am", team1: "TBD", team2: "TBD" },
	{ id: 23, stage: "Round of 32", date: "Tue, 30 Jun", group: "Knockout", time: "10:30 pm", team1: "TBD", team2: "TBD" },
	{ id: 24, stage: "Round of 32", date: "Wed, 1 Jul", group: "Knockout", time: "2:30 am", team1: "TBD", team2: "TBD" },
	{ id: 25, stage: "Round of 32", date: "Wed, 1 Jul", group: "Knockout", time: "6:30 am", team1: "TBD", team2: "TBD" },
	{ id: 26, stage: "Round of 32", date: "Wed, 1 Jul", group: "Knockout", time: "9:30 pm", team1: "TBD", team2: "TBD" },
	{ id: 27, stage: "Round of 32", date: "Thu, 2 Jul", group: "Knockout", time: "1:30 am", team1: "TBD", team2: "TBD" },
	{ id: 28, stage: "Round of 32", date: "Thu, 2 Jul", group: "Knockout", time: "5:30 am", team1: "TBD", team2: "TBD" },
	{ id: 29, stage: "Round of 32", date: "Fri, 3 Jul", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
	{ id: 30, stage: "Round of 32", date: "Fri, 3 Jul", group: "Knockout", time: "4:30 am", team1: "TBD", team2: "TBD" },
	{ id: 31, stage: "Round of 32", date: "Fri, 3 Jul", group: "Knockout", time: "8:30 am", team1: "TBD", team2: "TBD" },
	{ id: 32, stage: "Round of 32", date: "Fri, 3 Jul", group: "Knockout", time: "11:30 pm", team1: "TBD", team2: "TBD" },
	{ id: 33, stage: "Round of 32", date: "Sat, 4 Jul", group: "Knockout", time: "3:30 am", team1: "TBD", team2: "TBD" },
	{ id: 34, stage: "Round of 32", date: "Sat, 4 Jul", group: "Knockout", time: "7:00 am", team1: "TBD", team2: "TBD" },

	// --- ROUND OF 16 ---
	{ id: 35, stage: "Round of 16", date: "Sat, 4 Jul", group: "Knockout", time: "10:30 pm", team1: "TBD", team2: "TBD" },
	{ id: 36, stage: "Round of 16", date: "Sun, 5 Jul", group: "Knockout", time: "2:30 am", team1: "TBD", team2: "TBD" },
	{ id: 37, stage: "Round of 16", date: "Mon, 6 Jul", group: "Knockout", time: "1:30 am", team1: "TBD", team2: "TBD" },
	{ id: 38, stage: "Round of 16", date: "Mon, 6 Jul", group: "Knockout", time: "5:30 am", team1: "TBD", team2: "TBD" },
	{ id: 39, stage: "Round of 16", date: "Tue, 7 Jul", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
	{ id: 40, stage: "Round of 16", date: "Tue, 7 Jul", group: "Knockout", time: "5:30 am", team1: "TBD", team2: "TBD" },
	{ id: 41, stage: "Round of 16", date: "Tue, 7 Jul", group: "Knockout", time: "9:30 pm", team1: "TBD", team2: "TBD" },
	{ id: 42, stage: "Round of 16", date: "Wed, 8 Jul", group: "Knockout", time: "1:30 am", team1: "TBD", team2: "TBD" },

	// --- QUARTER-FINALS ---
	{ id: 43, stage: "Quarter-finals", date: "Fri, 10 Jul", group: "Knockout", time: "1:30 am", team1: "TBD", team2: "TBD" },
	{ id: 44, stage: "Quarter-finals", date: "Sat, 11 Jul", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
	{ id: 45, stage: "Quarter-finals", date: "Sun, 12 Jul", group: "Knockout", time: "2:30 am", team1: "TBD", team2: "TBD" },
	{ id: 46, stage: "Quarter-finals", date: "Sun, 12 Jul", group: "Knockout", time: "6:30 am", team1: "TBD", team2: "TBD" },

	// --- FINALS WEEK ---
	{ id: 47, stage: "Semi-finals", date: "Wed, 15 Jul", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
	{ id: 48, stage: "Semi-finals", date: "Thu, 16 Jul", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
	{ id: 49, stage: "Third place play-off", date: "Sun, 19 Jul", group: "Knockout", time: "2:30 am", team1: "TBD", team2: "TBD" },
	{ id: 50, stage: "Final", date: "Mon, 20 Jul", group: "Knockout", time: "12:30 am", team1: "TBD", team2: "TBD" },
];

export default matchData;
