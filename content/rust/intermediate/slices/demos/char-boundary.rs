fn main() {
    let port = String::from("Åsgard");
    let end: usize = "1".parse().unwrap();
    println!("{} bytes", port.len());
    println!("{}", &port[..end]);
}
