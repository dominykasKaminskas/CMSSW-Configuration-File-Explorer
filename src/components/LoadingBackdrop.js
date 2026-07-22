// React
import { useEffect, useState, useRef } from 'react';
import React from 'react';

// MUI
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Custom Components
import LoadingIndicator from './LoadingIndicator';

export default function LoadingBackdrop({backdrop, loading, success}) {
	const [open, setOpen] = React.useState(true);
  	const handleClose = () => {
    	setOpen(false);
  	};
  	const handleOpen = () => {
    	setOpen(true);
  	};

  	return (
    <div>
      {backdrop &&(
      	<Backdrop
        sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
        open={backdrop}
        // onClick={handleClose}
      >
      	<Paper sx={{padding: 3}}>
      		<Stack direction="row" spacing={2} sx={{justifyContent: "center", alignItems: "center"}}>
      			<LoadingIndicator loading={loading.config} success={success.config}/>
      			<Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
      				Reading config file... (takes about 30s)
      			</Typography>
      		</Stack>
      		<Stack direction="row" spacing={2} sx={{justifyContent: "center", alignItems: "center"}}>
      			<LoadingIndicator loading={loading.parse} success={success.parse}/>
      			<Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
      				Parsing config file... (takes up to 5min)
      			</Typography>
      		</Stack>
      	</Paper>
      </Backdrop>
      )}
    </div>
  );
}