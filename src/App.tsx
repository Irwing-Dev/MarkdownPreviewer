import './App.css'

import { useState } from 'react'
import ReactMarkdown from "react-markdown";
import remarkGfm from 'remark-gfm';

const customComponents = {
h1: ({ ...props }) => <h1 style={{ fontSize: "2em" }} {...props} />
};

const App: React.FC = () => {
  const defaultMessage = `
  # Welcome to my React Markdown Previewer!
## This is a sub-heading...
### And here's some other cool stuff:

Heres some code, \`<div></div>\`, between 2 backticks.

\`\`\`
// this is multi-line code:

function anotherExample(firstLine, lastLine) {
  if (firstLine == '\`\`\`' && lastLine == '\`\`\`') {
    return multiLineCode;
  }
}
\`\`\`

You can also make text **bold**... whoa!
Or _italic_.
Or... wait for it... **_both!_**
And feel free to go crazy ~~crossing stuff out~~.

There's also [links](https://www.freecodecamp.org), and
> Block Quotes!

And if you want to get really crazy, even tables:

Wild Header | Crazy Header | Another Header?
------------ | ------------- | -------------
Your content can | be here, and it | can be here....
And here. | Okay. | I think we get it.

- And of course there are lists.
  - Some are bulleted.
     - With different indentation levels.
        - That look like this.

1. And there are numbered lists too.
1. Use just 1s if you want!
1. And last but not least, let's not forget embedded images:
![freeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)
`
  const [textareaMessage, setTextareaMessage] = useState(defaultMessage);

  const handleTextareValue = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextareaMessage(e.target.value);
  }

  return (
    <main className="flex flex-col items-center w-screen p-8 bg-black">
      <section className="max-w-3/5 w-2/5 min-w-80 bg-white">
        <div className="flex justify-between p-3 items-center shadow-2xl bg-[#4AA3A3]">
          <div className='flex items-center gap-3'>
            <i className="fa fa-free-code-camp" title="no-stack-sub-sack"></i>
            <span><strong>Editor</strong></span>
          </div>
          <i className="fa fa-arrows-alt cursor-pointer"></i>
        </div>
        <textarea className="bg-[#C0D8D8] w-full p-1 min-h-52" name="" id="editor" value={textareaMessage} onChange={handleTextareValue}>
        </textarea>
      </section>
      <section className="max-w-3/5 w-4/5 min-w-80 bg-[#C0D8D8] font-normal p-2 whitespace-pre-wrap">
        <ReactMarkdown children={textareaMessage} remarkPlugins={[remarkGfm]} components={customComponents} />
      </section>
    </main>
  )
}

export default App
