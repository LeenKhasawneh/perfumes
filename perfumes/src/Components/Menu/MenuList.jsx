import { Container, Grid } from "@mui/material";
// import { Container, Grid } from "@mui/system";
import MenuCard from "./MenuCard";
import { Typography } from "@mui/material";

function MenuList() {
  const perfumeMenu = [
    {
      id: 1,
      name: "Dior J'adore",
      description:
        "Floral fragrance with notes of jasmine,rose, and ylang-ylang.",
      image:
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEBMQEBAPEg8QEBAOEA8PEBAQDw0QFREYFhURExYYHSggGBolGxUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGi0dHSItLy8tMS0tLS0tLy4tLi0tLS4tLS8tLS0tMC0tLS4rLS0tLTUtLS8tLS0tLTc1LS8tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABQYCAwQBB//EAEMQAAIBAgMEBwYDBAcJAAAAAAABAgMRBBIhBQYxQSJRYXGBkaETMkJSscFiwtEjcqLwBxVTkqOy8RQkJTM0Q2Nzgv/EABkBAQADAQEAAAAAAAAAAAAAAAACAwQFAf/EACMRAQEAAgEEAgMBAQAAAAAAAAABAhEDBBIhMVGBMkFhIhP/2gAMAwEAAhEDEQA/APuIAAAAAAAAAAAAAAcO2q0oUZOLtJppP5VZtvyTBEZj9uzlUdHDRTcXlnVkrxT5qC59/DvNLwdafv1akm+PSaj5LQw3Zwy9mnx7essKpkfay6niK/LB1Yawq1ItdUnby4GeC3hnCapYlK0moxrRVrP8a+68ibnSKrvTh0ot+J5fBPK6oEXu/Vk4SjJt5JpRb5xlShU9HNrwJQmhZoAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAHBtzDzqUKkaf/Mytw4aytw161deJ3gEUbdHbEIUnGteEqbcWpRaba+FLi32cSXp7y05OzcaEX7rxN6c5rrUHbTxMNs4KVOedOTpzlfWTl7Ob1tryfLy6io7+4a8aNZXyvPRla/OLlG9u6SMd5ssbrTVOPHKb+V2q7dgleE6dZc1RfTXcru5Vt79r54RVOnV6XKVKcZLsaaNG6NL/AHeN+V+J0bM2c8bi3rJYeg+laUkpy5R7SE6nPK60n/xxx879Lju7h6kKCdVZatS05Qvf2fRUYw71GMb9tyUPIqyt1aHpvjHQAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAANeIoqcXB8JK3d2lE3nw7eCrJ+9SnTqeKqZZfmL+VLeiN6OLXJ0m/4kzL1M9Vfw33ELsf9ngpT+VSfWXLdjAeww1OPxyXtKj65y1f6eBTsLH/AIfPv6raZj6JBaLuRV0kltqzqLda/rIAG9kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACpbyS/Y4p/gy/4luPgWxspe3p3wleT+L2a7buaf3MvU3xIv4Z7cGBV8BVXUpPnyZ9Aw880Iy+aMZeauUTYazYWrHsnzLfu/Vz4WjL/wAUE+9Kz+hV0d82fxZ1Hr7SAAN7IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0Y2eWnN/haXe9EU3emeXBTt8VenHlwTX6Fq2vO0Yx+aSfhHpfVLzKXvxUtg6S5zr31V+Uny7zHz3eWviNPFPH227rPNSkuvN28iw7nVL4bJzpValPuWbMvRlX3Ml0WvxMnt1amTEYij1uNWP0f2Kenus59rOabxqzgA6TEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB43YCH2vUvNr5IW6+lLV+ij5lL/AKQ6tlhaSdvfm1dJ2sktPMtFWTm839pPNxSeXl/CkUv+kSsv9rpQfGFLmr2u2+PiYMr3W1rxmtR3boztfW+vZ9iZhV9jtCnL4aqdJ8eeq9Subqy10+30JveSMlGFVXvBqSt2Mzy68/FXZTeWvlegaMFiFUpwqLhOKlpryN51pdzbnWaAAegAAAAAAAAAAAAAAAAAAAAAAAAAABw7XqWp5V71R+zXYn7z8r+Z3Fe2hjoyxEo3sqUcid1Zzesu/kvAq5su3FZxY3LJhDWolpaK7ef+h883xq59oT0l0VGOnZZaa9h9Cw0rSctWn1JW83Y+dbcwFdYmpVq0ZQhKV1O0pRer5x0Rj9YtUn+kju5Kz/V68S17Qp56LWnDrKfsOXSVu3hGT59xdKLvBrXh8sinHzuJ5+9s9xcZmpSoyfSpSaS/D/NiznzvZeJeGxqbdoVNJaWXe7n0NO5u6XPeGvhl6jHWW/l6ADSoAAAAAAAAAAAAAAAAAAAAAAAAAABpxdZQhKb+GLZR5yzT11fPvfH1LLvPiMtJR5zlw64x1f2XiV/Z9K81fru/DUyc93lp1Oix7eO5fKdw0MsUupHlWipJ8VfjZ8e9cGbY8Dx8BrxpXvztF/1PRve1n1x6P00fkdVOll0jmfe1+qNrR7T4lc4sZ6Sym/aJx+FSvPJFzWqcnmyvsXDxLFsDE+0oRfOPQfhw9LEZtOF0+483Sre9DrvLuaeq9V5FnHJhn4/Zy4TLg3+4soANbmgAAAAAAAAAAAAAAAAAAAAAAAAAAqG8lVzxDj8NOEIf/Unnl6KPmZbLp6t9Ssccp55Sn/aVatRfu5siXlAltnx6PezFbvLbsa7OLTs5HjMmeNEmVqZ4jNoxaCzbDGK8SI2LX9nicvLPG3dO8X62JetwK3jLxrJr4oyV/wB3pr/KMve13HN43H5fQwYUZ5oqXWk/NGZrccAAAAAAAAAAAAAAAAAAAAAAAAObaNb2dGpP5acpeKWh0kdvB/08182SH96aR5l6Swm8pFZo0sqjH5acE+/Km/VsmcJG0V3EfVXTl+8yUoqyMc9upy3/ADG1ho9se2JyM22towkjfYwkhp7K5qvAgNqx6UJclUhfubs/RlgqkHtmF4S7FfyI1q4lr2FUzYem+ajlfenb7HeQ269S9Ka6q02uyMrSX1Jk1Y+o5fLNZ0ABJWAAAAAAAAAAAAAAAAAAAAABH7Z92C661O/nf7EgR+2fch2VYP0ZHP8AGrOL84goq8u9krSIyjx8SVpGTF0edtijOwgjZYukY7WvKa5xOixhJDTyVw1kRGPjeL7mTVdEPjeDKsm7gdu51S8akepUJ+dJR/IWMq+5fGr+5Q/OWg08f4xg6ma5aAAmoAAAAAAAAAAAAAAAAAAAAAA4drr9nfqlF+tvudxzbRjelPuv5akcvxqfHdZxXqfElKRFUyUw74GTB0ed1xRsRhEzRojDSxjJGxmEj2vI4cQQmPejJvEsr+0paMz5ul00SW5cejVl/wCuHkm/zFlITdClbD3+epKXgrR+xNmnj/GOf1N3y5AAJqAAAAAAAAAAAAAAAAAAAAAAMakbpp8GmvMyAFSp6Nxeji2mu1OxJ4VnLtui6dXP8NTXTipLj9vUzweIi+EkZO2y6dPLOZ4SxLRM0aac0bcxdGKxkYSPcxqq1D2kjjxjK9j05aLmybxVZcL+Bo2dTVSsklonmk+xa2+nmUZY7rfx59mNqfwFBU6UIL4YpePP1OgA1zw5du7ugADwAAAAAAAAAAAAAAAAAAAAAAABx7Uw+eGiu4vNl+Zc4+XrYqWKtSkm05U5dKNSLs7PrXBl5K9t3CuEZNQc6UrvLBNypT61bk+PY79ZVySzzGrp8pb2VwQwmIks2GxKs9claN4+DWq9TF/1vH/tYap2xquP1ILY+8SoTcKjyq+ma6t5l6wG1aVWKcZxfiiOPbl+13J38d1ZL9IHNteXDD4ePbKtm+hk8FjGr4jEwguLjQjq+zNLgWHE7RpQV5Til2tFB3n3q9q3Sw/Tb06Ov0GXbP2847nndTGT6bNobfo05OFNSnUeicnxlyb7C2bp4aapKtV9+rFZVa2WnxVlyu9fIom5e7FevX9rXhOFCOsnUi4us/kjfl1vqPrCVuHD6HvHN+XnU5TGdk9/t6AC5hAAAAAAAAAAAAAAAAAAAAAAAAAAAPGABy7Q9x9zKzjeC8fsAV5e13G14DjLuX1LLsr3P56wBEuRIAAsZwAAAAAAAAAAAAAAAH//2Q==",
    },

    {
      id: 2,
      name: "Gucci Bloom",
      description: "white floral scent featuring tuberose and jasmine.",
      image:
        "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTkDCbMGSM6jgIUyaqLugnoRn8E4BBCGS-MQHYG57Mb2vwdd1ClXkXDBS4EMhWfMed4T0jTicQMPvP-b6x2wknZTFZZKFRXJQ_gTfhTBTB8RaahuSCQMox9dOoHO3fzysolJUJ9D0Y&usqp=CAc",
    },
    {
      id: 3,
      name: "Chloé Eau de Parfum",
      description: "Feminine fragrance with fresh rose and peony notes.",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS6N9iDz1_l7tmxXk49smWo6hZWFjAKS_Hy3AtxrrHSJgjKILOmviPgUcv0h1xGM1ZC3QBeAOUbhAbnC3ckk3nQWbBpe0RwMx1hrsKOmMNSPmGhbEWGYH5b2Zx4TN00YBr_s_OS1Q&usqp=CAc",
    },
    {
      id: 4,
      name: "Marc Jacobs Daisy",
      description:
        "Light and youthful floral scent with hints of violet and jasmine.",
      image:
        "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQf5RKKz1lueBNqEtByybYw4yQRahf3UULheRPxfcDB5mQ9Lsv5_vdX4fxPVub0tkoD7bE479nxD162Epryk3pT6DLUdL8DtV1wIuneced3ROsJCVSnkpyIqbvhrrGxGBqQLmSPVu4uEQ&usqp=CAc",
    },
    {
      id: 5,
      name: "Viktor & Rolf Flowerbomb",
      description:
        "Intense floral explosion blending jasmine, orange blossom.",
      image:
        "data:image/jpeg;base64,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",
    },
  ];

  return (
    <>
      <Container sx={{ py: 6 }}>
        <Typography variant="h4" align="center" fontWeight="bold">
          Our Perfumes
        </Typography>
        <Grid container spacing={4}>
          {perfumeMenu.map((perfume) => {
            return (
              <Grid item xs={12} sm={6} md={5} key={perfume.id}>
                <MenuCard
                  name={perfume.name}
                  description={perfume.description}
                  image={perfume.image}
                />
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}

export default MenuList;
