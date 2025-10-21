
import React, { useState, useEffect } from 'react';
import { render, Text, Box} from 'ink';
const Border = () => {
	return (
		<Box
			borderStyle={{
				topLeft: '↘',
				top: '↓',
				topRight: '↙',
				left: '→',
		bottomLeft: '↗',
		bottom: '↑',
		bottomRight: '↖',
		right: '←'
	}}
>
	<Text>Custom</Text>
</Box>)}

export default render(<Border />);