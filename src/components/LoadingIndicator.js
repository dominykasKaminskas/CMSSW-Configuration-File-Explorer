// React
import * as React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { green } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';

// React Icons
import { MdCheckCircleOutline } from "react-icons/md";
import { GrInProgress } from "react-icons/gr";

export default function LoadingIndicators({loading, success}) {

  	const buttonSx = {
	  ...(success && {
	    bgcolor: green[500],
	    '&:hover': {
	      bgcolor: green[700],
	    },
	  }),
	};

	return (
		<Box sx={{ display: 'flex', alignItems: 'center' }}>
	      <Box sx={{ m: 1, position: 'relative' }}>
	        <Fab
	          aria-label="save"
	          // color="inherit"
	          sx={buttonSx}
	          // onClick={handleButtonClick}
	        >
	          {success ? <MdCheckCircleOutline /> : <GrInProgress />}
	        </Fab>
	        {loading && (
	          <CircularProgress
	            size={68}
	            sx={{
	              color: green[500],
	              position: 'absolute',
	              top: -6,
	              left: -6,
	              zIndex: 1,
	            }}
	          />
	        )}
	      </Box>
		</Box>
	);
}