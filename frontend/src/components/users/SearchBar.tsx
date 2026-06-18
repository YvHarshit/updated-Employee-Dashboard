import TextField from "@mui/material/TextField";


interface SearchBarProps {
  search: string
  setSearch: (value: string) => void
}

const SearchBar = ({ search, setSearch }: SearchBarProps) => {
  return (
   <TextField fullWidth  placeholder="Search by name" value={search} 
   onChange={(e) => setSearch(e.target.value)}
  variant="outlined"
  sx=
  {{"& .MuiOutlinedInput-root": 
    {  backgroundColor: "#2c3d28", color: "white",
      "& fieldset": { borderColor: "#555"},
      "&.Mui-focused fieldset": {borderColor: "#a8d96c", borderWidth: 2},
    }, 
    "& .MuiOutlinedInput-input": { color: "white",  },
  }}
/>
  );
};

export default SearchBar
