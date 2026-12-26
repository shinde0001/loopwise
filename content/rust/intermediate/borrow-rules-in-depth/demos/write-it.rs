fn main() {
    let mut ports = vec![String::from("Ash Bay"), String::from("Old Mill")];
    let home = &ports[0];
    println!("Home port: {}", home);
    ports.push(String::from("Reed Point"));
    println!("{:?}", ports);
}
