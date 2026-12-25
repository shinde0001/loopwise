fn main() {
    let route = "North Pier -> Stonehaven";
    println!("{}", route.contains("Stonehaven"));
    println!("{}", route.contains("Ash Bay"));
    println!("{}", route.starts_with("North"));
    println!("{}", route.is_empty());
}
