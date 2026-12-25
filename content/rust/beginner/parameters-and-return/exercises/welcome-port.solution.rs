fn main() {
    welcome("Ash Bay");
    welcome("Stonehaven");
    welcome("Reed Point");
}

fn welcome(port: &str) {
    println!("Welcome to {}", port);
    println!("Please keep your ticket");
}
