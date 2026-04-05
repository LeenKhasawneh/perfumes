import{
 Card,
CardContent, 
Typography,
Button,
CardActions,
CardMedia,
} from "@mui/material";

function MenuCard({ name, description,image }) {
  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia component="img" image={image} height="450"/>
        <CardContent>
          <Typography>{name}</Typography>
          <Typography>{description}</Typography>
        </CardContent>
        <CardActions>
          <Button size="small">Add To Cart</Button>
          <Button size="small">View</Button>
        </CardActions>
      </Card>
    </>
  );
}
export default MenuCard;