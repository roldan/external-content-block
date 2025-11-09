(function() {
	const { registerBlockType } = wp.blocks;
	const { createElement: el } = wp.element;
	const { TextControl, ToggleControl, RangeControl, PanelBody, Placeholder } = wp.components;
	const { __ } = wp.i18n;

	registerBlockType("external-content-block/url-block", {
		title: __("URL Block", "external-content-block"),
		description: __("Displays the content from an external URL on the page", "external-content-block"),
		category: "widgets",
		icon: "admin-links",
		attributes: {
			url: {
				type: "string",
				default: ""
			},
			sanitize_html: {
				type: "boolean",
				default: true
			},
			timeout: {
				type: "number",
				default: 5
			},
			cache_ttl: {
				type: "number",
				default: 0
			}
		},
		edit: function(props) {
			const { attributes, setAttributes } = props;
			const { url, sanitize_html, timeout, cache_ttl } = attributes;

			// Validate URL format
			function isValidURL(string) {
				try {
					new URL(string);
					return true;
				} catch (_) {
					return false;
				}
			}

			const isValid = url === "" || isValidURL(url);

			return el(
				"div",
				{ className: "external-content-block-editor" },
				!url ? el(
					Placeholder,
					{
						label: __("URL Block", "external-content-block"),
						instructions: __("Enter a URL to load and display external content", "external-content-block")
					},
					el(TextControl, {
						label: __("URL", "external-content-block"),
						value: url,
						onChange: (value) => setAttributes({ url: value }),
						placeholder: "https://example.com",
						help: __("Enter the full URL of the content you want to display", "external-content-block")
					})
				) : el(
					PanelBody,
					{ title: __("URL Block Settings", "external-content-block"), initialOpen: true },
					el(TextControl, {
						label: __("URL", "external-content-block"),
						value: url,
						onChange: (value) => setAttributes({ url: value }),
						placeholder: "https://example.com",
						help: isValid 
							? __("The URL to fetch content from", "external-content-block")
							: el("span", { style: { color: "#d63638" } }, __("Please enter a valid URL (e.g., https://example.com)", "external-content-block"))
					}),
					el(ToggleControl, {
						label: __("Sanitize HTML", "external-content-block"),
						checked: sanitize_html,
						onChange: (value) => setAttributes({ sanitize_html: value }),
						help: __("When enabled, HTML will be sanitized for security. When disabled, content will be injected exactly as received (including scripts and all HTML tags). Use only if you trust the source URL.", "external-content-block")
					}),
					el(RangeControl, {
						label: __("Timeout (seconds)", "external-content-block"),
						value: timeout,
						onChange: (value) => setAttributes({ timeout: value }),
						min: 1,
						max: 60,
						help: __("Maximum time to wait for the request to complete", "external-content-block")
					}),
					el(RangeControl, {
						label: __("Cache TTL (seconds)", "external-content-block"),
						value: cache_ttl,
						onChange: (value) => setAttributes({ cache_ttl: value }),
						min: 0,
						max: 86400,
						help: cache_ttl === 0 
							? __("Caching is disabled. Set to a value greater than 0 to enable caching.", "external-content-block")
							: __("Content will be cached for " + cache_ttl + " seconds", "external-content-block")
					})
				)
			);
		},
		save: function() {
			// Dynamic blocks don't save content, it's rendered server-side
			return null;
		}
	});
})();

