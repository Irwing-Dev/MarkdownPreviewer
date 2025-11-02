import './App.css'
import 'font-awesome/css/font-awesome.min.css';

import { useState } from 'react';
import MarkDownPreview from "@uiw/react-markdown-preview";

const defaultMessage = `# Welcome to my React Markdown Previewer!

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

You can also make text **bold**... whoa! Or _italic_. Or... wait for it... **_both!_**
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

const customComponents = {
  img: ({...props}) => <img style={{backgroundColor: "transparent"}} {...props} />
}

const App: React.FC = () => {
  const [textareaMessage, setTextareaMessage] = useState(defaultMessage);

  const handleTextareValue = (e: React.ChangeEvent<HTMLTextAreaElement>) => setTextareaMessage(e.target.value);

  const expandEditorDiv = () => {
    if (document.querySelector("#expand-editor")?.getAttribute("id") == "expand-editor") {
      document.querySelector("#previewer-section")?.setAttribute("class", "hidden");
      document.querySelector("textarea")?.setAttribute("class", "h-screen");
      document.querySelector(".fa-arrows-alt")?.setAttribute("class", "fa fa-compress");
      document.querySelector("#expand-editor")?.setAttribute("id", "shrink-editor");
    } else {
      document.querySelector("#previewer-section")?.setAttribute("class", "w-11/12 sm:w-2/5  bg-[#C0D8D8]");
      document.querySelector("textarea")?.setAttribute("class", "");
      document.querySelector(".fa-compress")?.setAttribute("class", "fa fa-arrows-alt");
      document.querySelector("#shrink-editor")?.setAttribute("id", "expand-editor");

    }
  }

  const expandPreviewerDiv = () => {
    if (document.querySelector("#expand-previewer")?.getAttribute("id") == "expand-previewer") {
      document.querySelector("#editor-section")?.setAttribute("class", "hidden");
      document.querySelector(".markdown-div")?.setAttribute("class", "wmde-markdown wmde-markdown-color shadow-[1px_1px_10px_2px_#3a5f5f] markdown-div h-screen");
      document.querySelector(".fa-arrows-alt")?.setAttribute("class", "fa fa-compress");
      document.querySelector("#expand-previewer")?.setAttribute("id", "shrink-previewer");
    } else {
      document.querySelector("#editor-section")?.setAttribute("class", "w-4/5 sm:w-2/6");
      document.querySelector(".markdown-div")?.setAttribute("class", "wmde-markdown wmde-markdown-color shadow-[1px_1px_10px_2px_#3a5f5f] markdown-div");
      document.querySelector(".fa-compress")?.setAttribute("class", "fa fa-arrows-alt");
      document.querySelector("#shrink-previewer")?.setAttribute("id", "expand-previewer");

    }
  }
  

  return (
    <main className="flex flex-col gap-4 items-center w-screen p-8">
      <section className="w-4/5 sm:w-2/6" id='editor-section'>
        <div className="flex justify-between p-3 items-center bg-[#4AA3A3] shadow-[1px_1px_10px_2px_#3a5f5f]">
          <div className='flex items-center gap-3'>
            <i className="fa fa-free-code-camp" title="no-stack-sub-sack"></i>
            <span><strong>Editor</strong></span>
          </div>
          <i className="fa fa-arrows-alt" onClick={expandEditorDiv} id="expand-editor"></i>
        </div>
        <textarea className="" name="" id="editor" value={textareaMessage} onChange={handleTextareValue}>
        </textarea>
      </section>
      <section className="w-11/12 sm:w-2/5  bg-[#C0D8D8]" id="previewer-section">
       <div className="flex justify-between p-3 items-center bg-[#4AA3A3] shadow-[1px_1px_10px_2px_#3a5f5f]">
          <div className='flex items-center gap-3'>
            <i className="fa fa-free-code-camp" title="no-stack-sub-sack"></i>
            <span><strong>Previewer</strong></span>
          </div>
          <i className="fa fa-arrows-alt" onClick={expandPreviewerDiv} id="expand-previewer"></i>
        </div>
        <MarkDownPreview source={textareaMessage} style={{backgroundColor: "transparent", padding: "2em"}} className="shadow-[1px_1px_10px_2px_#3a5f5f] markdown-div"  components={customComponents} />
      </section>
    </main>
  )
}

export default App
