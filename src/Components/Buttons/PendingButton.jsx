import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import PendingIcon from '@mui/icons-material/Pending';
import useMediaQuery from "@mui/material/useMediaQuery";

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

export default function PendingButton() {

  const isMobile = useMediaQuery("(max-width:600px)");


  return (<>

    {
      isMobile ? <Button
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={- 1}
        startIcon={< PendingIcon />}
        sx={{ bgcolor: "red" , height:isMobile && "20px", width:isMobile && "3px"}}
        
      >
        
        < VisuallyHiddenInput
          type="file"
          onChange={(event) => console.log(event.target.files)}
          multiple
        />
      </Button > :

        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<PendingIcon />}
          sx={{ bgcolor: "#FFC107" }}
        >
          Pending
        
        </Button>

    }


  </>);
}
