// React
import React, { useContext } from 'react';

// Custom components
import { ColorModeContext } from '../theme';

// MUI
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

// React icons
import { MdMenu } from "react-icons/md";
import { MdOutlineLightMode, MdOutlineDarkMode } from "react-icons/md";

export default function Header({title}) {
	const theme = useTheme();
  	const { toggleColorMode } = useContext(ColorModeContext);

	return (
		<AppBar position="static" sx={{ mb: 2 }}>
	        	<Toolbar>
	        		<IconButton
		            	size="large"
			            edge="start"
			            color="inherit"
			            aria-label="menu"
			            sx={{ mr: 2 }}
		          	>
	            		<MdMenu />
	          		</IconButton>
	          		<Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
	            		{title}
	          		</Typography>
	          		<IconButton onClick={toggleColorMode}>
				    	{theme.palette.mode === 'dark' ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
				    </IconButton>
	          		{/*<Button color="inherit">Login</Button>*/}
	        	</Toolbar>
	      </AppBar>
	);
}