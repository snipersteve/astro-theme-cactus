import { toString as mdastToString } from "mdast-util-to-string";

export function remarkReadingTime() {
	// @ts-expect-error:next-line
	return (tree, { data }) => {
		const textOnPage = mdastToString(tree);
		const cjkCount = (textOnPage.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
		const nonCjkText = textOnPage.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ");
		const enWordCount = (nonCjkText.match(/[A-Za-z0-9_]+/g) || []).length;
		const totalWords = cjkCount + enWordCount;
		const minutes = Math.max(1, Math.ceil(totalWords / 400));
		data.astro.frontmatter.readingTime = `约 ${totalWords} 字 · ${minutes} 分钟`;
	};
}
