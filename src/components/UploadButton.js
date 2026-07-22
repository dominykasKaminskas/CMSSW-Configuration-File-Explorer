// React
import React from 'react';

// MUI
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';

// React icons
import { MdFileUpload } from "react-icons/md";

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export default function UploadButton(props) {
	const {onChange, ...btnProps} = props;
	return (
		<Button component="label" role={undefined} variant="contained" color="inherit"  tabIndex={-1} startIcon={<MdFileUpload />}>
			Upload files
		  	<VisuallyHiddenInput type="file" onChange={onChange} multiple />
		</Button>
	);
}