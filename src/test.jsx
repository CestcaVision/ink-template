import React from 'react';
import { render, Text,Box, Newline, Spacer } from 'ink';
const Test = () => {
    return (
        <Box flexDirection='column'>
            <Box>
                    <Text color="red">Text</Text>
</Box>
{/* <Newline /> */}
<Box>

    <Text backgroundColor="blue">Test Component</Text>
    </Box>
    </Box>

    );
}

render(<Test />);