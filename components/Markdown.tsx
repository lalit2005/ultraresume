import { Box } from '@chakra-ui/react';
import ReactMarkdown from 'react-markdown';

// react-markdown escapes raw HTML and drops javascript: and other unsafe URLs
const Markdown = ({ text }: { text?: string | null }) => (
  <Box
    sx={{
      a: { color: 'twitter.500', textDecoration: 'underline' },
      'ul, ol': { paddingLeft: '1.25rem' },
    }}>
    <ReactMarkdown>{text || ''}</ReactMarkdown>
  </Box>
);

export default Markdown;
