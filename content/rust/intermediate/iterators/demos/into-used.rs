fn main() {
    let ports = vec![String::from("Ash Bay"), String::from("Old Mill")];
    for port in ports {
        println!("{}", port);
    }
    println!("{} ports", ports.len());
}
