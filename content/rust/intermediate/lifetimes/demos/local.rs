fn make_port() -> &'static str {
    let port = String::from("Reed Point");
    &port
}

fn main() {
    println!("{}", make_port());
}
