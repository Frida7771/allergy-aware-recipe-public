import Button from "@mui/material/Button";
export function button(type: String){
    return(
        <>
            <Button variant="outlined">{type}</Button>
        </>
    );
}