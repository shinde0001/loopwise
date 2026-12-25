fn main() {
    welcome("North Pier");
    welcome("Ash Bay");
    welcome("Old Mill");
    welcome("Stonehaven");
    welcome("Reed Point");
}

fn welcome(port: &str) {
    println!("Welcome to {}", port);
}
