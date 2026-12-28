import isentinel, { GLOB_JS } from "@isentinel/eslint-config";

export default isentinel(
	{
		name: "project/root",
		ignores: ["generator-cspell-dicts/**/*"],
		namedConfigs: true,
		roblox: false,
		root: ["./dictionaries/"],
		type: "package",
	},
	{
		name: "project/root/js",
		ignores: [GLOB_JS],
	},
	{
		name: "project/package-json",
		files: ["**/package.json"],
		rules: {
			"package-json/require-types": "off",
		},
	},
);
