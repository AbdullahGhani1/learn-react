import { useState } from 'react';

interface ExpandableTextProps {
   children: string;
   maxChars?: number;
}
const ExpandableText = ({ children, maxChars = 180 }: ExpandableTextProps) => {
   const [isExpanded, setIsExpanded] = useState(false);
   if (children.length <= maxChars)
      return <p className="body-text">{children}</p>;
   const text = isExpanded ? children : children.substring(0, maxChars);

   return (
      <p className="body-text expandable">
         {text} ....&nbsp;
         {!isExpanded && <span className="fade-clip" />}
         <button
            className="expand-btn"
            onClick={() => setIsExpanded(!isExpanded)}
         >
            {isExpanded ? 'Show less ↑' : 'Read more ↓'}
         </button>
      </p>
   );
};

export default ExpandableText;
