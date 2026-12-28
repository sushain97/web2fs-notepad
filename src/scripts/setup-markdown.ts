import { Classes } from '@blueprintjs/core';
import type { HLJSApi } from 'highlight.js';
import type MarkdownIt from 'markdown-it';
import classNames from 'classnames';

let highlightJs: HLJSApi | undefined;
let highlightJsPromise: Promise<void> | undefined;

const loadHighlightJs = (refreshCallback?: () => void) => {
  if (!highlightJs && !highlightJsPromise) {
    highlightJsPromise = import('highlight.js')
      .then((module) => {
        highlightJs = module.default;
      })
      .catch((err: unknown) => {
        console.warn('Unable to load highlighting library: ', err);
      })
      .finally(() => {
        highlightJsPromise = undefined;
        if (highlightJs) {
          refreshCallback?.();
        }
      });
  }
};

export default (md: typeof MarkdownIt, refreshCallback?: () => void): MarkdownIt => {
  const highlight = (content: string, language: string) => {
    if (!highlightJs) {
      loadHighlightJs(refreshCallback);
      return '';
    }

    try {
      if (language && highlightJs.getLanguage(language)) {
        return highlightJs.highlight(content, { ignoreIllegals: true, language }).value;
      }

      return highlightJs.highlightAuto(content).value;
    } catch (err) {
      console.warn('Unable to highlight code block: ', err);
      return '';
    }
  };

  const markdownIt = md({
    highlight,
    linkify: true,
    typographer: true,
  });

  const defaultLinkRenderer =
    markdownIt.renderer.rules.link_open ??
    ((tokens, idx, options, _, self) => {
      return self.renderToken(tokens, idx, options);
    });
  markdownIt.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const href = token.attrGet('href');

    if (href && !href.startsWith('#')) {
      const attrIndex = token.attrIndex('target');
      const { attrs } = token;
      if (attrIndex < 0 || attrs == null) {
        token.attrPush(['target', '_blank']);
      } else {
        attrs[attrIndex][1] = '_blank';
      }
    }

    return defaultLinkRenderer(tokens, idx, options, env, self);
  };

  markdownIt.renderer.rules.table_open = () => {
    return `<table class="${classNames(
      Classes.HTML_TABLE,
      Classes.HTML_TABLE_BORDERED,
      Classes.COMPACT,
    )}">\n`;
  };

  return markdownIt;
};
