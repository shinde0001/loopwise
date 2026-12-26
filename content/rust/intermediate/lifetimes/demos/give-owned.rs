fn make_port() -> String {
    String::from("Reed Point")
}

fn home_port() -> &'static str {
    "North Pier"
}

fn main() {
    println!("{} {}", make_port(), home_port());
}
