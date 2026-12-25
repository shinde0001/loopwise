fn main() {
    let port = String::from("Stonehaven");
    welcome(&port);
    println!("Still mine: {}", port);
}

fn welcome(name: &String) {
    println!("Welcome to {}", name);
}
