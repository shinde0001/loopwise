fn main() {
    let name = String::from("Heron");
    let announce = move || println!("Now boarding: {}", name);
    announce();
    println!("{}", name);
}
