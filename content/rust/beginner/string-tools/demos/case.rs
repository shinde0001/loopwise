fn main() {
    let typed = "ash BAY";
    println!("{}", typed.to_uppercase());
    println!("{}", typed.to_lowercase());
    println!("{}", typed == "Ash Bay");
    println!("{}", typed.to_lowercase() == "ash bay");
}
