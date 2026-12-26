fn main() {
    for line in ["Swan,Ash Bay,3", "Swan,Ash Bay", "", " Wren , Stonehaven , 4 "] {
        let parts: Vec<&str> = line.split(',').collect();
        println!("{} parts: {:?}", parts.len(), parts);
    }
}
