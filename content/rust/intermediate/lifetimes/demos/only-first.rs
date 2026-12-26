fn first_of<'a>(a: &'a str, b: &str) -> &'a str {
    println!("(ignoring {})", b);
    a
}

fn main() {
    let morning = String::from("North Pier");
    let port;
    {
        let evening = String::from("Ash Bay");
        port = first_of(&morning, &evening);
    }
    println!("{}", port);
}
