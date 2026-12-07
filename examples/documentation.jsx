import {useMdkReveal} from '@tobiasoberpaul/design-system/site-motion';
import {CodeBlock} from '@tobiasoberpaul/design-system/code-block';
import {Card} from '@tobiasoberpaul/design-system/ui/card';
import {Button} from '@tobiasoberpaul/design-system/ui/button';
import {DocumentationToc} from '@tobiasoberpaul/design-system/documentation-toc';
import LibraryGuide from './docs/guide.mdx';
import AiGuide from './docs/ai.mdx';
import React,{useMemo,useRef} from 'react';
const documentationSections=['Getting started','Behaviors','HTML attributes','Interaction triggers','Content and timing','Design tokens','Lifecycle and accessibility','AI integration'];
const slug=text=>text.toLowerCase().replaceAll(' ','-');
export function Documentation({ai=false,linkTo,header}){
 const root=useRef(null),article=useRef(null),back=useRef(null);
 useMdkReveal(root,{key:ai,selector:':scope > article'});
 const sections=useMemo(()=>(ai?['Overview','Setup','Capabilities','Without MCP']:documentationSections).map(title=>({title,id:slug(title)})),[ai]);
 return <div className="documentation" data-ds-reader="" ref={root}>
  <DocumentationToc sections={sections} root={root} article={article} header={header} backRef={back} backLink={ai?linkTo('docs'):undefined} backLabel="Back to documentation"/>
  <article className="ds-prose" ref={article}>{ai?<AiGuide components={{pre:CodeBlock}}/>:<LibraryGuide components={{pre:CodeBlock}} aiLink={linkTo('ai')}/>}
   <footer className="docs-download" aria-labelledby="docs-download-title"><Card className="ds-callout-card"><h2 id="docs-download-title">Put motion into practice.</h2><p>Explore the library in a live preview and adapt the HTML to your components.</p><Button asChild><a {...linkTo('code')}>Open the code playground</a></Button></Card></footer>
  </article>
 </div>;
}
